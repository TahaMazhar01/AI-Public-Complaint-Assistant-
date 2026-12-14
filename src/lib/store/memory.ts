import { buildSeed } from "../seed";
import type {
  Complaint,
  ComplaintEvent,
  ComplaintStatus,
  DuplicateMatch,
} from "../types";
import { distanceMetres, formatTrackingId } from "../utils";
import {
  DUPLICATE_MIN_SIMILARITY,
  DUPLICATE_RADIUS_M,
  OPEN_STATUSES,
  clusterNote,
  computeStats,
  jaccard,
  tokenise,
  type Stats,
} from "./stats";
import type { ComplaintFilters, DuplicateInput } from "./types";

/* ============================================================
   IN-MEMORY BACKEND
   A seeded week of Lahore civic traffic. Used when Supabase is
   not configured — which is how the app stays demonstrable on a
   laptop with no network and no credentials.
   ============================================================ */

interface Db {
  complaints: Complaint[];
  events: ComplaintEvent[];
  sequence: number;
}

/* Survive Next.js hot reloads — otherwise the demo city resets
   every time a file is saved. */
const globalRef = globalThis as unknown as { __awaazDb?: Db };

function db(): Db {
  if (!globalRef.__awaazDb) {
    const seeded = buildSeed(64);
    globalRef.__awaazDb = {
      complaints: seeded.complaints,
      events: seeded.events,
      sequence: 1000,
    };
  }
  return globalRef.__awaazDb;
}

export async function listComplaints(
  f: ComplaintFilters = {},
): Promise<Complaint[]> {
  let rows = [...db().complaints];

  if (f.status && f.status !== "all") {
    rows =
      f.status === "open"
        ? rows.filter((c) => OPEN_STATUSES.includes(c.status))
        : rows.filter((c) => c.status === f.status);
  }
  if (f.department && f.department !== "all") {
    rows = rows.filter((c) => c.department_id === f.department);
  }
  if (f.priority && f.priority !== "all") {
    rows = rows.filter((c) => c.priority === f.priority);
  }
  if (f.category && f.category !== "all") {
    rows = rows.filter((c) => c.category === f.category);
  }
  if (f.parentsOnly) {
    rows = rows.filter((c) => c.is_cluster_parent);
  }
  if (f.clusterId) {
    rows = rows.filter((c) => c.cluster_id === f.clusterId);
  }
  if (f.search?.trim()) {
    const q = f.search.trim().toLowerCase();
    rows = rows.filter(
      (c) =>
        c.title.toLowerCase().includes(q) ||
        c.tracking_id.toLowerCase().includes(q) ||
        c.raw_text.toLowerCase().includes(q) ||
        (c.neighbourhood ?? "").toLowerCase().includes(q),
    );
  }

  return f.limit ? rows.slice(0, f.limit) : rows;
}

export async function getComplaint(idOrTracking: string): Promise<Complaint | null> {
  const key = idOrTracking.trim().toUpperCase();
  return (
    db().complaints.find(
      (c) => c.id === idOrTracking || c.tracking_id.toUpperCase() === key,
    ) ?? null
  );
}

export async function getEvents(complaintId: string): Promise<ComplaintEvent[]> {
  return db()
    .events.filter((e) => e.complaint_id === complaintId)
    .sort((a, b) => a.created_at.localeCompare(b.created_at));
}

export async function nextTrackingId(): Promise<string> {
  return formatTrackingId(++db().sequence, "LHR");
}

export async function insertComplaint(
  c: Complaint,
  timeline: ComplaintEvent[],
): Promise<Complaint> {
  const store = db();
  store.complaints.unshift(c);
  store.events.push(...timeline);
  return c;
}

export async function updateStatus(
  id: string,
  status: ComplaintStatus,
  note: string,
): Promise<Complaint | null> {
  const store = db();
  const c = store.complaints.find((x) => x.id === id);
  if (!c) return null;

  c.status = status;
  c.updated_at = new Date().toISOString();
  if (status === "resolved") c.resolved_at = c.updated_at;

  store.events.push({
    id: `${id}-ev-${Date.now()}`,
    complaint_id: id,
    created_at: c.updated_at,
    kind: status === "resolved" ? "resolved" : "status_changed",
    actor: "officer",
    message: note,
    meta: null,
  });

  // Officers work the parent of a cluster. Every citizen whose report was
  // merged into it holds their own tracking number, and that number has to
  // move with the case, or a fixed drain stays "routed" for eight people.
  if (c.is_cluster_parent && c.cluster_id) {
    for (const m of store.complaints) {
      if (m.cluster_id !== c.cluster_id || m.id === c.id) continue;
      m.status = status;
      m.updated_at = c.updated_at;
      if (status === "resolved") m.resolved_at = c.updated_at;
      store.events.push({
        id: `${m.id}-ev-${Date.now()}`,
        complaint_id: m.id,
        created_at: c.updated_at,
        kind: status === "resolved" ? "resolved" : "status_changed",
        actor: "officer",
        message: clusterNote(c.tracking_id, note),
        meta: null,
      });
    }
  }
  return c;
}


/* Mirrors the Postgres path: category identity, physical proximity, and
   token overlap must all agree before two reports are the same case. */
export async function findDuplicates(
  input: DuplicateInput,
): Promise<DuplicateMatch[]> {
  if (input.lat == null || input.lng == null) return [];
  const radius = input.radiusM ?? DUPLICATE_RADIUS_M;
  const tokens = tokenise(input.text);

  return db()
    .complaints.filter(
      (c) =>
        c.category === input.category &&
        c.status !== "resolved" &&
        c.lat != null &&
        c.lng != null,
    )
    .map((c) => ({
      complaint_id: c.id,
      tracking_id: c.tracking_id,
      similarity: jaccard(tokens, tokenise(`${c.raw_text} ${c.title}`)),
      distance_m: distanceMetres(
        { lat: input.lat!, lng: input.lng! },
        { lat: c.lat!, lng: c.lng! },
      ),
      created_at: c.created_at,
    }))
    .filter(
      (m) => m.distance_m <= radius && m.similarity >= DUPLICATE_MIN_SIMILARITY,
    )
    .sort((a, b) => b.similarity - a.similarity)
    .slice(0, 50);
}

export async function getStats(now: Date = new Date()): Promise<Stats> {
  return computeStats(db().complaints, now);
}

/** Exposed for the Supabase seed script, which reuses the same corpus. */
export function seedCorpus() {
  return buildSeed(64);
}

/* ------------------------------------------------------------
   CLUSTER JOIN
   A new report that matches an existing one does not just record
   a number on itself: it joins that case and the case's own
   corroboration count goes up. Without this the citizen is told
   "your report was merged" while the officer's queue never moves,
   which makes the merge cosmetic.
   ------------------------------------------------------------ */
export async function attachToCluster(
  matchId: string,
): Promise<{ clusterId: string; parentId: string } | null> {
  const store = db();
  const match = store.complaints.find((c) => c.id === matchId);
  if (!match) return null;

  // The match may already be in a cluster, or may be a standalone case
  // that is about to become the first parent of one.
  if (!match.cluster_id) {
    match.cluster_id = match.id;
    match.is_cluster_parent = true;
  }
  const clusterId = match.cluster_id;

  // A cluster with no parent is malformed and would be invisible in the
  // queue, which filters to parents. Promote its earliest member, which is
  // also the semantically right parent: whoever reported it first.
  let parent = store.complaints.find(
    (c) => c.cluster_id === clusterId && c.is_cluster_parent,
  );
  if (!parent) {
    const members = store.complaints
      .filter((c) => c.cluster_id === clusterId)
      .sort((a, b) => a.created_at.localeCompare(b.created_at));
    parent = members[0] ?? match;
    parent.is_cluster_parent = true;
  }

  parent.duplicate_count += 1;
  parent.updated_at = new Date().toISOString();

  return { clusterId, parentId: parent.id };
}
