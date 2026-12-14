import { fmt, type Dictionary } from "@/lib/i18n";
import type { Stats } from "@/lib/store";

/* The five figures an officer reads first. Shared by the overview and
   the dispatch queue so the two can never disagree. */
export default function AdminMetrics({ stats, t }: { stats: Stats; t: Dictionary }) {
  const items = [
    {
      label: t.console.openCases,
      value: stats.open,
      sub: fmt(t.console.arrivedToday, { n: stats.last24h }),
    },
    {
      label: t.console.critical,
      value: stats.critical,
      sub: t.console.awaitingAction,
      tone: "critical",
    },
    {
      label: t.console.pastDeadline,
      value: stats.overdue,
      sub: t.console.slaMissed,
      tone: "critical",
    },
    {
      label: t.console.resolved,
      value: `${stats.resolvedPct}%`,
      sub: fmt(t.console.casesClosed, { n: stats.resolved }),
      tone: "good",
    },
    {
      label: t.console.medianClose,
      value: `${stats.medianHours}h`,
      sub: t.console.reportToFix,
    },
  ];

  return (
    <section className="border-console-rule bg-console-rule grid grid-cols-2 gap-px border sm:grid-cols-5">
      {items.map((m) => (
        <div key={m.label} className="bg-console-raised px-4 py-4 last:col-span-2 sm:last:col-span-1">
          <div className="type-eyebrow text-console-faint">{m.label}</div>
          <div
            className={`type-numeral mt-2.5 text-[2.25rem] ${
              m.tone === "critical" && Number(m.value) > 0
                ? "text-p1"
                : m.tone === "good"
                  ? "text-resolved"
                  : ""
            }`}
          >
            {m.value}
          </div>
          <div className="type-meta text-console-faint mt-1.5">{m.sub}</div>
        </div>
      ))}
    </section>
  );
}
