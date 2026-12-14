import Link from "next/link";
import LiveMap from "@/components/LiveMap";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import { fmt } from "@/lib/i18n";
import { getI18n } from "@/lib/i18n/server";
import { toPins } from "@/lib/pins";
import { getStats, listComplaints } from "@/lib/store";

export const dynamic = "force-dynamic";
export const metadata = { title: "Live map" };

/* The public map. Citizens see where problems are open and how many
   people stand behind each one, but not whose they are: pins carry no
   tracking number and open no case. Staff get the linked version
   under /admin/map. */
export default async function MapPage() {
  const { t } = await getI18n();
  const [complaints, stats] = await Promise.all([
    listComplaints({ status: "open", parentsOnly: true, limit: 400 }),
    getStats(),
  ]);

  return (
    <div className="bg-console text-console-ink flex h-dvh flex-col">
      <header className="border-console-rule flex h-20 shrink-0 items-center justify-between gap-4 border-b px-5 sm:h-28 sm:px-7">
        <div className="flex items-baseline gap-3">
          <Link
            href="/"
            className="text-[22px] leading-none sm:text-[30px]"
            style={{ fontVariationSettings: '"wdth" 122, "wght" 700', letterSpacing: "0.02em" }}
          >
            AWAAZ
          </Link>
          <span className="type-eyebrow text-console-faint">{t.map.title}</span>
        </div>

        <div className="type-meta text-console-muted hidden items-center gap-5 md:flex">
          <span>{fmt(t.map.open, { n: stats.open })}</span>
          <span className="text-p1">{fmt(t.map.critical, { n: stats.critical })}</span>
          <span>{t.common.city}</span>
        </div>

        <nav className="type-eyebrow text-console-faint flex items-center gap-5">
          <Link href="/" className="hover:text-console-ink hidden transition-colors sm:inline">
            {t.portal.nav.report}
          </Link>
          <Link href="/track" className="hover:text-console-ink hidden transition-colors sm:inline">
            {t.portal.nav.myComplaint}
          </Link>
          <Link href="/" className="hover:text-console-ink transition-colors sm:hidden">
            {t.common.exit}
          </Link>
          <LanguageSwitcher dark />
        </nav>
      </header>

      <h1 className="sr-only">{t.map.title}</h1>

      <div className="min-h-0 flex-1">
        <LiveMap pins={toPins(complaints, "public")} />
      </div>
    </div>
  );
}
