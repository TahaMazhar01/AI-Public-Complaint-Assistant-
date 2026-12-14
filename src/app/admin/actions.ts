"use server";

import { revalidatePath } from "next/cache";
import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";
import {
  ADMIN_COOKIE,
  SESSION_HOURS,
  adminConfigured,
  checkCredentials,
  createSessionToken,
  safeNext,
} from "@/lib/auth";
import { getAdminSession } from "@/lib/auth-server";
import { updateStatus } from "@/lib/store";
import type { ComplaintStatus } from "@/lib/types";

/* ------------------------------------------------------------
   SIGN IN / SIGN OUT
   ------------------------------------------------------------ */

export type LoginState =
  | { error: null }
  | { error: "invalid" | "notConfigured" | "locked"; minutes?: number };

/* A small in-process limiter: five wrong attempts from one address
   lock it out for fifteen minutes. Enough to stop a password being
   guessed by script against a single server; a multi-instance
   deployment would want a shared store. */
const MAX_ATTEMPTS = 5;
const LOCK_MS = 15 * 60_000;
const attempts = (globalThis as unknown as {
  __awaazLogin?: Map<string, { n: number; until: number }>;
}).__awaazLogin ??= new Map();

export async function login(_prev: LoginState, form: FormData): Promise<LoginState> {
  if (!adminConfigured()) return { error: "notConfigured" };

  const h = await headers();
  const ip = (h.get("x-forwarded-for") ?? "").split(",")[0].trim() || h.get("x-real-ip") || "local";
  const now = Date.now();
  const rec = attempts.get(ip);
  if (rec && rec.until > now) {
    return { error: "locked", minutes: Math.ceil((rec.until - now) / 60_000) };
  }

  const username = String(form.get("username") ?? "");
  const password = String(form.get("password") ?? "");

  if (!checkCredentials(username, password)) {
    const n = (rec && rec.until <= now && rec.until !== 0 ? 0 : (rec?.n ?? 0)) + 1;
    attempts.set(ip, { n, until: n >= MAX_ATTEMPTS ? now + LOCK_MS : 0 });
    return n >= MAX_ATTEMPTS
      ? { error: "locked", minutes: Math.ceil(LOCK_MS / 60_000) }
      : { error: "invalid" };
  }

  attempts.delete(ip);
  const store = await cookies();
  store.set(ADMIN_COOKIE, createSessionToken(username.trim()), {
    path: "/",
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    maxAge: SESSION_HOURS * 3600,
  });

  redirect(safeNext(form.get("next")));
}

export async function logout() {
  const store = await cookies();
  store.delete(ADMIN_COOKIE);
  redirect("/admin/login");
}

/* ------------------------------------------------------------
   CASE ACTIONS
   Server actions are public POST endpoints whatever page calls
   them, so each one checks the session itself.
   ------------------------------------------------------------ */

const NOTES: Record<ComplaintStatus, string> = {
  submitted: "Returned to intake.",
  routed: "Reassigned to the department queue.",
  acknowledged: "Complaint acknowledged by the department.",
  in_progress: "Field team dispatched to site.",
  resolved: "Work completed and site verified.",
  rejected: "Closed. Outside this department's remit.",
};

const STATUSES = Object.keys(NOTES) as ComplaintStatus[];

export async function changeStatus(complaintId: string, status: ComplaintStatus) {
  if (!(await getAdminSession())) return { ok: false as const, error: "unauthorised" };
  if (!STATUSES.includes(status)) return { ok: false as const, error: "invalid" };

  const updated = await updateStatus(complaintId, status, NOTES[status]);
  if (!updated) return { ok: false as const, error: "notFound" };

  // Both surfaces show this case, and the landing counters read from it.
  revalidatePath("/admin", "layout");
  revalidatePath("/track", "layout");
  revalidatePath("/");
  revalidatePath("/map");

  return { ok: true as const, status: updated.status };
}

