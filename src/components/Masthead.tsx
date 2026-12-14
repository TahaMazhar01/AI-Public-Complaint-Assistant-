import Link from "next/link";
import { getI18n } from "@/lib/i18n/server";
import LanguageSwitcher from "./LanguageSwitcher";

/* The citizen surface header. Staff have their own, inverted, behind a
   sign-in, because the two surfaces are never meant to be confused.
   Nothing here leads to the staff side; that lives in the footer. */
export default async function Masthead() {
  const { t } = await getI18n();
  const nav = [
    { href: "/", label: t.portal.nav.report },
    { href: "/track", label: t.portal.nav.myComplaint },
    { href: "/map", label: t.portal.nav.map },
    { href: "/help", label: t.portal.nav.help },
  ];

  return (
    <header className="rule-b bg-paper/85 sticky top-0 z-40 backdrop-blur-sm">
      <div className="mx-auto flex h-20 max-w-[1400px] items-center justify-between gap-4 px-5 sm:h-28 sm:px-8">
        <Link href="/" className="shrink-0">
          <span
            className="text-[22px] leading-none sm:text-[30px]"
            style={{
              fontFamily: "var(--font-archivo)",
              fontVariationSettings: '"wdth" 122, "wght" 700',
              letterSpacing: "0.02em",
            }}
          >
            AWAAZ
          </span>
        </Link>

        <nav className="type-action text-ink-muted hidden items-center gap-8 text-[1.05rem] md:flex">
          {nav.map((n) => (
            <Link key={n.href} href={n.href} className="hover:text-ink transition-colors">
              {n.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <span className="type-meta text-ink-muted hidden items-center gap-2 text-[0.85rem] sm:flex">
            <span className="pulse-dot text-resolved block size-2 rounded-full bg-current" />
            <span className="tracking-wider uppercase">{t.common.city}</span>
          </span>
          <LanguageSwitcher />
        </div>
      </div>

      {/* On a phone, which is how most complaints arrive, the links stay
          visible as a strip rather than hiding behind a menu icon. */}
      <nav className="rule-t type-action text-ink-muted flex gap-6 overflow-x-auto px-5 py-2.5 text-[0.95rem] md:hidden">
        {nav.map((n) => (
          <Link key={n.href} href={n.href} className="hover:text-ink shrink-0 transition-colors">
            {n.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
