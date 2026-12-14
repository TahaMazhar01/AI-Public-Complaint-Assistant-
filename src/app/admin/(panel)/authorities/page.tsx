import Link from "next/link";
import { getI18n } from "@/lib/i18n/server";
import { DEPARTMENTS } from "@/lib/taxonomy";
import { listComplaints } from "@/lib/store";
import { OPEN_STATUSES } from "@/lib/store/stats";
import type { DepartmentId } from "@/lib/types";

export const dynamic = "force-dynamic";
export const metadata = { title: "Authorities" };

interface Row {
  id: DepartmentId;
  total: number;
  open: number;
  overdue: number;
  resolved: number;
  onTime: number;
  hours: number[];
}

export default async function AdminAuthorities() {
  const { t } = await getI18n();
  const a = t.portal.admin.authorities;
  // Cases, not reports: a cluster of twelve is one job for the department.
  const cases = await listComplaints({ parentsOnly: true });
  const now = new Date();

  const rows = new Map<DepartmentId, Row>(
    (Object.keys(DEPARTMENTS) as DepartmentId[]).map((id) => [
      id,
      { id, total: 0, open: 0, overdue: 0, resolved: 0, onTime: 0, hours: [] },
    ]),
  );

  for (const c of cases) {
    const r = rows.get(c.department_id);
    if (!r) continue;
    r.total++;
    if (OPEN_STATUSES.includes(c.status)) {
      r.open++;
      if (new Date(c.due_at) < now) r.overdue++;
    }
    if (c.status === "resolved") {
      r.resolved++;
      if (c.resolved_at) {
        r.hours.push((new Date(c.resolved_at).getTime() - new Date(c.created_at).getTime()) / 3600_000);
        if (new Date(c.resolved_at) <= new Date(c.due_at)) r.onTime++;
      }
    }
  }

  const median = (xs: number[]) => {
    if (!xs.length) return null;
    const s = [...xs].sort((x, y) => x - y);
    return Math.round(s[Math.floor(s.length / 2)]);
  };
  const pct = (n: number, d: number) => (d ? `${Math.round((n / d) * 100)}%` : "—");

  const list = [...rows.values()].sort((x, y) => y.overdue - x.overdue || y.open - x.open);

  const th = "type-eyebrow px-4 py-2.5 font-normal";

  return (
    <main className="w-full flex-1 px-5 py-7 sm:px-7">
      <h1 className="type-h2">{a.heading}</h1>
      <p className="type-body text-console-muted mt-2 max-w-[70ch]">{a.lead}</p>

      <div className="border-console-rule mt-6 overflow-x-auto border">
        <table className="w-full min-w-[820px] border-collapse">
          <thead>
            <tr className="border-console-rule text-console-faint border-b">
              <th className={`${th} text-start`}>{a.colAuthority}</th>
              <th className={`${th} text-end`}>{a.colTotal}</th>
              <th className={`${th} text-end`}>{a.colOpen}</th>
              <th className={`${th} text-end`}>{a.colOverdue}</th>
              <th className={`${th} text-end`}>{a.colResolved}</th>
              <th className={`${th} text-end`}>{a.colOnTime}</th>
              <th className={`${th} text-end`}>{a.colMedian}</th>
              <th className={th} />
            </tr>
          </thead>
          <tbody>
            {list.map((r) => {
              const d = DEPARTMENTS[r.id];
              const m = median(r.hours);
              return (
                <tr key={r.id} className="border-console-rule border-b last:border-b-0">
                  <td className="px-4 py-3.5">
                    <div className="type-action" dir="ltr">
                      {d.shortName}
                    </div>
                    <div className="type-meta text-console-faint mt-0.5">{t.remit[r.id]}</div>
                  </td>
                  <td className="type-body px-4 py-3.5 text-end tabular-nums">{r.total}</td>
                  <td className="type-body text-console-muted px-4 py-3.5 text-end tabular-nums">{r.open}</td>
                  <td
                    className={`type-body px-4 py-3.5 text-end tabular-nums ${r.overdue ? "text-p1" : "text-console-faint"}`}
                  >
                    {r.overdue}
                  </td>
                  <td className="type-body text-console-muted px-4 py-3.5 text-end tabular-nums">
                    {r.resolved}
                    <span className="text-console-faint ms-1.5 text-[0.8em]">{pct(r.resolved, r.total)}</span>
                  </td>
                  <td className="type-body text-resolved px-4 py-3.5 text-end tabular-nums">
                    {pct(r.onTime, r.resolved)}
                  </td>
                  <td className="type-body text-console-muted px-4 py-3.5 text-end tabular-nums">
                    {m == null ? "—" : `${m}h`}
                  </td>
                  <td className="px-4 py-3.5 text-end">
                    <Link
                      href={`/admin/queue?dept=${r.id}`}
                      className="type-meta text-console-faint hover:text-console-ink border-console-rule hover:border-console-ink border px-2 py-1 transition-colors"
                    >
                      {a.queue}
                    </Link>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </main>
  );
}
