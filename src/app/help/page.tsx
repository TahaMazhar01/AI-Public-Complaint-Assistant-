import { Phone } from "lucide-react";
import Masthead from "@/components/Masthead";
import SiteFooter from "@/components/SiteFooter";
import { getI18n } from "@/lib/i18n/server";
import { CATEGORY_LIST } from "@/lib/taxonomy";

export const dynamic = "force-dynamic";
export const metadata = { title: "Help" };

/* Helpline numbers are national short codes. They are links, so a
   phone can dial them with one tap: for someone who cannot read
   well, a big tappable number is the whole page. */
const HELPLINES = [
  { key: "rescue", number: "1122", urgent: true },
  { key: "police", number: "15", urgent: true },
  { key: "fire", number: "16", urgent: true },
  { key: "edhi", number: "115", urgent: true },
  { key: "wasa", number: "1334", urgent: false },
  { key: "lesco", number: "118", urgent: false },
  { key: "sngpl", number: "1199", urgent: false },
] as const;

export default async function HelpPage() {
  const { t } = await getI18n();
  const h = t.portal.help;

  return (
    <div className="flex min-h-full flex-col">
      <Masthead />

      <main className="mx-auto w-full max-w-[1100px] flex-1 px-5 py-10 sm:px-8">
        <div className="type-eyebrow text-ink-faint mb-6 flex items-center gap-3">
          <span className="bg-signal block h-px w-8" />
          <span>{h.eyebrow}</span>
        </div>
        <h1 className="type-h1 max-w-[18ch] text-balance">{h.title}</h1>
        <p className="type-lead mt-5 max-w-[56ch]">{h.lead}</p>

        {/* ── helplines ── */}
        <section className="mt-12">
          <h2 className="type-eyebrow text-p1 mb-4">{h.emergencyEyebrow}</h2>
          <ul className="grid gap-px sm:grid-cols-2 lg:grid-cols-4">
            {HELPLINES.map((l) => (
              <li key={l.key}>
                <a
                  href={`tel:${l.number}`}
                  className={`group flex h-full items-center gap-4 border p-4 transition-colors ${
                    l.urgent
                      ? "border-p1/40 bg-p1/5 hover:bg-p1/10"
                      : "border-rule hover:bg-paper-raised"
                  }`}
                >
                  <Phone className={`size-5 shrink-0 ${l.urgent ? "text-p1" : "text-ink-faint"}`} />
                  <div className="min-w-0">
                    <div className="type-numeral text-[1.9rem] leading-none" dir="ltr">
                      {l.number}
                    </div>
                    <div className="type-meta text-ink-muted mt-1.5">{h.lines[l.key]}</div>
                  </div>
                </a>
              </li>
            ))}
          </ul>
        </section>

        {/* ── how it works ── */}
        <section className="rule-t mt-14 pt-8">
          <h2 className="type-eyebrow text-ink-faint mb-6">{h.howEyebrow}</h2>
          <ol className="grid gap-8 sm:grid-cols-3">
            {h.how.map((step, i) => (
              <li key={step.title}>
                <div className="type-numeral text-signal text-[2.5rem] leading-none">{i + 1}</div>
                <h3 className="type-h3 mt-3">{step.title}</h3>
                <p className="type-body text-ink-muted mt-2">{step.body}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* ── what can be reported ── */}
        <section className="rule-t mt-14 pt-8">
          <h2 className="type-eyebrow text-ink-faint mb-5">{h.whatEyebrow}</h2>
          <ul className="flex flex-wrap gap-2">
            {CATEGORY_LIST.map((c) => (
              <li key={c.id} className="border-rule type-body text-ink-muted border px-3 py-1.5">
                {t.category[c.id]}
              </li>
            ))}
          </ul>
        </section>

        {/* ── questions ── */}
        <section className="rule-t mt-14 pt-8">
          <h2 className="type-eyebrow text-ink-faint mb-4">{h.faqEyebrow}</h2>
          <div>
            {h.faq.map((f) => (
              <details key={f.q} className="rule-b group py-4">
                <summary className="type-h3 cursor-pointer list-none marker:hidden">
                  <span className="text-signal me-2 inline-block transition-transform group-open:rotate-45">
                    +
                  </span>
                  {f.q}
                </summary>
                <p className="type-body text-ink-muted mt-3 max-w-[64ch] ps-6">{f.a}</p>
              </details>
            ))}
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
