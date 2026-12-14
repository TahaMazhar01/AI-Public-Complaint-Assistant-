import Link from "next/link";
import LoginForm from "@/components/admin/LoginForm";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import { adminConfigured, safeNext } from "@/lib/auth";
import { getI18n } from "@/lib/i18n/server";

export const dynamic = "force-dynamic";
export const metadata = { title: "Staff sign-in" };

export default async function AdminLogin({ searchParams }: PageProps<"/admin/login">) {
  const sp = await searchParams;
  const { t } = await getI18n();
  const a = t.portal.auth;

  return (
    <div className="bg-console text-console-ink flex min-h-dvh flex-col">
      <header className="border-console-rule flex h-20 items-center justify-between border-b px-5 sm:h-24 sm:px-7">
        <div className="flex items-baseline gap-3">
          <span
            className="text-[22px] leading-none sm:text-[28px]"
            style={{ fontVariationSettings: '"wdth" 122, "wght" 700', letterSpacing: "0.02em" }}
          >
            AWAAZ
          </span>
          <span className="type-eyebrow text-console-faint">{t.portal.admin.title}</span>
        </div>
        <LanguageSwitcher dark />
      </header>

      <main className="flex flex-1 items-center justify-center px-5 py-12">
        <div className="border-console-rule bg-console-raised w-full max-w-md border p-7 sm:p-9">
          <div className="type-eyebrow text-signal flex items-center gap-3">
            <span className="bg-signal block h-px w-8" />
            {a.eyebrow}
          </div>
          <h1 className="type-h1 mt-5">{a.title}</h1>
          <p className="type-body text-console-muted mt-3">{a.lead}</p>

          <LoginForm next={safeNext(sp.next)} configured={adminConfigured()} />

          <Link
            href="/"
            className="type-meta text-console-faint hover:text-console-ink mt-7 inline-block transition-colors"
          >
            ← {a.backToPublic}
          </Link>
        </div>
      </main>
    </div>
  );
}
