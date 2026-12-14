import LiveMap from "@/components/LiveMap";
import { fmt } from "@/lib/i18n";
import { getI18n } from "@/lib/i18n/server";
import { toPins } from "@/lib/pins";
import { getStats, listComplaints } from "@/lib/store";

export const dynamic = "force-dynamic";
export const metadata = { title: "Live map" };

export default async function AdminMap() {
  const { t } = await getI18n();
  const [complaints, stats] = await Promise.all([
    listComplaints({ status: "open", parentsOnly: true, limit: 400 }),
    getStats(),
  ]);

  return (
    <main className="flex min-h-0 flex-1 flex-col">
      <div className="border-console-rule flex flex-wrap items-center justify-between gap-3 border-b px-5 py-3 sm:px-7">
        <h1 className="type-h3">{t.map.title}</h1>
        <div className="type-meta text-console-muted flex items-center gap-5">
          <span>{fmt(t.map.open, { n: stats.open })}</span>
          <span className="text-p1">{fmt(t.map.critical, { n: stats.critical })}</span>
          <span className="text-p1">{fmt(t.map.overdue, { n: stats.overdue })}</span>
        </div>
      </div>
      <div className="h-[calc(100dvh-9rem)] min-h-[420px] lg:h-auto lg:flex-1">
        <LiveMap pins={toPins(complaints, "staff")} linkBase="/admin/cases" />
      </div>
    </main>
  );
}
