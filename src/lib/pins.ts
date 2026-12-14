import type { Complaint } from "./types";

/** Only what a pin draws. Complaints carry the citizen's words, name and
    phone number; none of that may reach a browser through the map. */
export type MapPin = Pick<
  Complaint,
  "id" | "lat" | "lng" | "priority" | "duplicate_count" | "title" | "category" | "department_id" | "created_at"
> & { tracking_id: string | null };

/** Server-side: strip complaints down to pins. The public map also drops
    tracking numbers, which open a case with the citizen's own words. */
export function toPins(complaints: Complaint[], audience: "public" | "staff"): MapPin[] {
  return complaints.map((c) => ({
    id: c.id,
    lat: c.lat,
    lng: c.lng,
    priority: c.priority,
    duplicate_count: c.duplicate_count,
    title: c.title,
    category: c.category,
    department_id: c.department_id,
    created_at: c.created_at,
    tracking_id: audience === "staff" ? c.tracking_id : null,
  }));
}
