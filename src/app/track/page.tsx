import { ArrowRight, CheckCircle2, QrCode, Search } from "lucide-react";
import Link from "next/link";
import { redirect } from "next/navigation";
import Masthead from "@/components/Masthead";
import SiteFooter from "@/components/SiteFooter";
import { fmt } from "@/lib/i18n";
import { getI18n } from "@/lib/i18n/server";
import { DEPARTMENTS } from "@/lib/taxonomy";
import { getComplaint, listComplaints } from "@/lib/store";
import { shortAgo } from "@/lib/utils";

export const dynamic = "force-dynamic";
export const metadata = { title: "My complaint" };

/* ============================================================
   MY COMPLAINT
   A citizen looks up their own case by the number on their
   receipt. There is deliberately no list and no search by area:
   the full register is a staff tool. A tracking number is the
   only key, so nobody browses other people's complaints.
   ============================================================ */

export default async function TrackLookup({ searchParams }: PageProps<"/track">) {
  const sp = await searchParams;
  const q = typeof sp.q === "string" ? sp.q.trim() : "";

  if (q) {
    const found = await getComplaint(q);
    if (found) redirect(`/track/${found.tracking_id}`);
  }

  const { t } = await getI18n();
  const l = t.portal.lookup;

  // Proof the system closes cases, without exposing whose they were.
  const resolved = (await listComplaints({ status: "resolved", parentsOnly: true }))
    .filter((c) => c.resolved_at)
    .sort((a, b) => b.resolved_at!.localeCompare(a.resolved_at!))
    .slice(0, 6);

  return (
    <div className="flex min-h-full flex-col">
      <Masthead />

      <main className="mx-auto w-full max-w-[1100px] flex-1 px-5 py-10 sm:px-8">
        <div className="type-eyebrow text-ink-faint mb-6 flex items-center gap-3">
          <span className="bg-signal block h-px w-8" />
          <span>{l.eyebrow}</span>
        </div>

        <h1 className="type-h1 max-w-[18ch] text-balance">{l.title}</h1>
        <p className="type-lead mt-5 max-w-[52ch]">{l.lead}</p>

        <form className="mt-8 flex max-w-xl items-stretch" action="/track">
          <div className="border-rule focus-within:border-ink flex flex-1 items-center gap-2.5 border border-e-0 px-3 transition-colors">
            <Search className="text-ink-faint size-4 shrink-0" />
            <input
              name="q"
              defaultValue={q}
              placeholder={l.placeholder}
              autoCapitalize="characters"
              autoComplete="off"
              spellCheck={false}
              dir="ltr"
              aria-label={l.placeholder}
              className="type-body placeholder:text-ink-faint/70 w-full bg-transparent py-3.5 font-mono outline-none"
            />
          </div>
          <button className="bg-ink text-paper hover:bg-signal inline-flex items-center gap-2 px-5 transition-colors">
            <span className="type-action">{l.submit}</span>
            <ArrowRight className="size-4 rtl:rotate-180" />
          </button>
        </form>

        {q && (
          <div role="alert" className="border-p1 bg-p1/5 mt-4 max-w-xl border px-4 py-3">
            <p className="type-action text-ink">{fmt(l.notFound, { q })}</p>
            <p className="type-meta text-ink-muted mt-1">{l.notFoundHint}</p>
          </div>
        )}

        <div className="mt-14 grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
          <section className="rule-t pt-6">
            <h2 className="type-eyebrow text-ink-faint inline-flex items-center gap-2">
              <QrCode className="size-3.5" />
              {l.whereEyebrow}
            </h2>
            <p className="type-body text-ink-muted mt-4 max-w-[44ch]">{l.whereBody}</p>
            <Link
              href="/"
              className="type-action border-ink hover:bg-ink hover:text-paper mt-6 inline-flex items-center gap-2 border px-4 py-2.5 transition-colors"
            >
              {l.reportNew}
              <ArrowRight className="size-4 rtl:rotate-180" />
            </Link>
          </section>

          <section className="rule-t pt-6">
            <h2 className="type-eyebrow text-ink-faint inline-flex items-center gap-2">
              <CheckCircle2 className="text-resolved size-3.5" />
              {l.recentEyebrow}
            </h2>
            {resolved.length === 0 ? (
              <p className="type-body text-ink-faint mt-4">{l.recentEmpty}</p>
            ) : (
              <ul className="mt-3">
                {resolved.map((c) => (
                  <li
                    key={c.id}
                    className="rule-b flex items-baseline justify-between gap-4 py-3"
                  >
                    <div className="min-w-0">
                      <div className="type-action truncate">{t.category[c.category]}</div>
                      <div className="type-meta text-ink-faint mt-0.5">
                        {c.neighbourhood} · <span dir="ltr">{DEPARTMENTS[c.department_id].shortName}</span>{" "}
                        · {shortAgo(c.resolved_at!)}
                      </div>
                    </div>
                    <span className="type-meta text-resolved shrink-0 tabular-nums">
                      {fmt(l.fixedIn, {
                        n: Math.max(
                          1,
                          Math.round(
                            (new Date(c.resolved_at!).getTime() - new Date(c.created_at).getTime()) /
                              3600_000,
                          ),
                        ),
                      })}
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </section>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
