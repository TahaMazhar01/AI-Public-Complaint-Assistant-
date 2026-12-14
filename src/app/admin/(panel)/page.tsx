import { AlertTriangle, ArrowRight, Layers } from "lucide-react";
import Link from "next/link";
import AdminMetrics from "@/components/admin/AdminMetrics";
import { fmt } from "@/lib/i18n";
import { getI18n } from "@/lib/i18n/server";
import { DEPARTMENTS, PRIORITY_META } from "@/lib/taxonomy";
import { getStats, listComplaints } from "@/lib/store";
import type { CategoryId, ComplaintStatus, Priority } from "@/lib/types";
import { slaCountdown } from "@/lib/utils";

export const dynamic = "force-dynamic";
export const metadata = { title: "Admin overview" };

const OPEN: ComplaintStatus[] = ["submitted", "routed", "acknowledged", "in_progress"];
const STATUS_ORDER: ComplaintStatus[] = [
  "routed",
  "acknowledged",
  "in_progress",
  "resolved",
  "rejected",
];
const STATUS_BAR: Record<ComplaintStatus, string> = {
  submitted: "bg-console-muted",
  routed: "bg-routed",
  acknowledged: "bg-routed",
  in_progress: "bg-progress",
  resolved: "bg-resolved",
  rejected: "bg-console-faint",
};
const PRIORITY_TEXT: Record<Priority, string> = {
  P1: "text-p1",
  P2: "text-p2",
  P3: "text-p3",
  P4: "text-p4",
};

export default async function AdminOverview() {
  const { t, locale } = await getI18n();
  const [stats, all] = await Promise.all([getStats(), listComplaints({})]);
  const now = new Date();

  // Cases are cluster parents; every merged report still counts as a report.
  const cases = all.filter((c) => c.is_cluster_parent);

  const attention = cases
    .filter(
      (c) => OPEN.includes(c.status) && (c.priority === "P1" || new Date(c.due_at) < now),
    )
    .sort((a, b) => {
      const p = PRIORITY_META[a.priority].rank - PRIORITY_META[b.priority].rank;
      return p !== 0 ? p : new Date(a.due_at).getTime() - new Date(b.due_at).getTime();
    });

  /* Reports received per day, last seven days, oldest first. */
  const dayKey = (d: Date) => d.toISOString().slice(0, 10);
  const days = Array.from({ length: 7 }, (_, i) => {
    const d = new Date(now);
    d.setHours(12, 0, 0, 0);
    d.setDate(d.getDate() - (6 - i));
    return d;
  });
  const perDay = new Map(days.map((d) => [dayKey(d), 0]));
  for (const c of all) {
    const k = dayKey(new Date(c.created_at));
    if (perDay.has(k)) perDay.set(k, perDay.get(k)! + 1);
  }
  const maxDay = Math.max(...perDay.values(), 1);
  const dayFmt = new Intl.DateTimeFormat(
    locale === "ur" ? "ur-PK" : locale === "zh" ? "zh-CN" : "en-GB",
    { weekday: "short" },
  );

  const byCategory = new Map<CategoryId, number>();
  for (const c of all) byCategory.set(c.category, (byCategory.get(c.category) ?? 0) + 1);
  const topCategories = [...byCategory.entries()].sort((a, b) => b[1] - a[1]).slice(0, 6);
  const maxCat = Math.max(...topCategories.map(([, n]) => n), 1);

  const byStatus = STATUS_ORDER.map((s) => ({
    s,
    n: cases.filter((c) => c.status === s).length,
  }));

  const lateAuthorities = stats.byDepartment
    .filter((d) => d.overdue > 0)
    .sort((a, b) => b.overdue - a.overdue)
    .slice(0, 6);

  return (
    <main className="w-full flex-1 px-5 py-7 sm:px-7">
      <h1 className="type-h2 mb-6">{t.portal.admin.overview.heading}</h1>

      <AdminMetrics stats={stats} t={t} />

      <div className="mt-7 grid gap-7 xl:grid-cols-[1.3fr_1fr]">
        {/* ── needs attention ── */}
        <section className="border-console-rule border">
          <header className="border-console-rule flex items-center justify-between gap-3 border-b px-4 py-3">
            <h2 className="type-eyebrow text-console-muted inline-flex items-center gap-2">
              <AlertTriangle className="text-p1 size-3.5" />
              {t.portal.admin.overview.attention}
              <span className="text-p1 tabular-nums">{attention.length}</span>
            </h2>
            <Link
              href="/admin/queue?view=overdue"
              className="type-meta text-console-faint hover:text-console-ink inline-flex items-center gap-1.5 transition-colors"
            >
              {t.portal.admin.overview.viewQueue}
              <ArrowRight className="size-3 rtl:rotate-180" />
            </Link>
          </header>

          {attention.length === 0 ? (
            <p className="type-body text-console-faint px-4 py-12 text-center">
              {t.portal.admin.overview.attentionEmpty}
            </p>
          ) : (
            <ul>
              {attention.slice(0, 8).map((c) => {
                const late = new Date(c.due_at) < now;
                return (
                  <li key={c.id} className="border-console-rule border-b last:border-b-0">
                    <Link
                      href={`/admin/cases/${c.tracking_id}`}
                      className="hover:bg-console-raised grid grid-cols-[3rem_1fr_auto] items-center gap-3 px-4 py-3 transition-colors"
                    >
                      <span className={`type-action ${PRIORITY_TEXT[c.priority]}`}>{c.priority}</span>
                      <div className="min-w-0">
                        <div className="type-action flex items-center gap-2 truncate">
                          {t.category[c.category]}
                          {c.duplicate_count > 0 && (
                            <span className="text-signal type-meta inline-flex items-center gap-1">
                              <Layers className="size-3" />
                              {c.duplicate_count}
                            </span>
                          )}
                        </div>
                        <div className="type-meta text-console-faint mt-0.5 truncate">
                          {c.neighbourhood} · {DEPARTMENTS[c.department_id].shortName} ·{" "}
                          <span dir="ltr">{c.tracking_id}</span>
                        </div>
                      </div>
                      <span
                        className={`type-meta tabular-nums ${late ? "text-p1" : "text-console-muted"}`}
                        dir="ltr"
                      >
                        {late
                          ? `${slaCountdown(c.due_at).replace("OVERDUE ", "")} ${t.console.late}`
                          : slaCountdown(c.due_at)}
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          )}
        </section>

        {/* ── last seven days ── */}
        <section className="border-console-rule border p-4">
          <h2 className="type-eyebrow text-console-muted">{t.portal.admin.overview.last7}</h2>
          <div className="mt-5 flex h-44 items-end gap-2" dir="ltr">
            {days.map((d) => {
              const n = perDay.get(dayKey(d)) ?? 0;
              return (
                <div key={dayKey(d)} className="flex h-full flex-1 flex-col items-center justify-end gap-1.5">
                  <span className="type-meta text-console-muted tabular-nums">{n}</span>
                  <div
                    className="bg-signal/80 w-full max-w-10"
                    style={{ height: `${Math.max(2, (n / maxDay) * 100)}%` }}
                    title={fmt(t.portal.admin.overview.reports, { n })}
                  />
                  <span className="type-meta text-console-faint">{dayFmt.format(d)}</span>
                </div>
              );
            })}
          </div>
        </section>
      </div>

      <div className="mt-7 grid gap-7 lg:grid-cols-3">
        {/* ── most reported ── */}
        <section className="border-console-rule border p-4">
          <h2 className="type-eyebrow text-console-muted mb-4">{t.portal.admin.overview.byCategory}</h2>
          <ul className="space-y-3">
            {topCategories.map(([cat, n]) => (
              <li key={cat}>
                <div className="flex items-baseline justify-between gap-2">
                  <span className="type-body text-console-muted truncate">{t.category[cat]}</span>
                  <span className="type-meta text-console-faint tabular-nums">{n}</span>
                </div>
                <div className="bg-console-sunk mt-1.5 h-1">
                  <div className="bg-console-muted h-full" style={{ width: `${(n / maxCat) * 100}%` }} />
                </div>
              </li>
            ))}
          </ul>
        </section>

        {/* ── by status ── */}
        <section className="border-console-rule border p-4">
          <h2 className="type-eyebrow text-console-muted mb-4">{t.portal.admin.overview.byStatus}</h2>
          <div className="bg-console-sunk flex h-2.5 w-full overflow-hidden" dir="ltr">
            {byStatus.map(({ s, n }) =>
              n > 0 ? (
                <div
                  key={s}
                  className={STATUS_BAR[s]}
                  style={{ width: `${(n / Math.max(cases.length, 1)) * 100}%` }}
                  title={`${t.status[s]} · ${n}`}
                />
              ) : null,
            )}
          </div>
          <ul className="mt-4 space-y-2.5">
            {byStatus.map(({ s, n }) => (
              <li key={s} className="flex items-center justify-between gap-2">
                <span className="type-body text-console-muted inline-flex items-center gap-2">
                  <span className={`block size-2 ${STATUS_BAR[s]}`} />
                  {t.status[s]}
                </span>
                <span className="type-meta text-console-faint tabular-nums">{n}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* ── most overdue authorities ── */}
        <section className="border-console-rule border p-4">
          <h2 className="type-eyebrow text-console-muted mb-4">{t.portal.admin.overview.byAuthority}</h2>
          {lateAuthorities.length === 0 ? (
            <p className="type-body text-console-faint">{t.portal.admin.overview.noOverdue}</p>
          ) : (
            <ul className="space-y-2.5">
              {lateAuthorities.map((d) => (
                <li key={d.id}>
                  <Link
                    href={`/admin/queue?view=overdue&dept=${d.id}`}
                    className="group flex items-baseline justify-between gap-2"
                  >
                    <span className="type-body text-console-muted group-hover:text-console-ink transition-colors">
                      {DEPARTMENTS[d.id].shortName}
                    </span>
                    <span className="type-meta text-p1 tabular-nums">
                      {d.overdue} {t.console.late}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
          <Link
            href="/admin/authorities"
            className="type-meta text-console-faint hover:text-console-ink mt-5 inline-flex items-center gap-1.5 transition-colors"
          >
            {t.portal.admin.nav.authorities}
            <ArrowRight className="size-3 rtl:rotate-180" />
          </Link>
        </section>
      </div>

    </main>
  );
}
