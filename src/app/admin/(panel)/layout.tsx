import { LogOut, UserRound } from "lucide-react";
import Link from "next/link";
import { logout } from "@/app/admin/actions";
import AdminNav from "@/components/admin/AdminNav";
import ConsoleClock from "@/components/ConsoleClock";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import LiveUpdates from "@/components/LiveUpdates";
import { requireAdmin } from "@/lib/auth-server";
import { getI18n } from "@/lib/i18n/server";
import { activeBackend } from "@/lib/store";

/* The staff surface. Deliberately inverted from the citizen site:
   warm near-black, dense, no marketing. It should feel like a room
   where work gets assigned, not a product page.

   The proxy has already turned signed-out visitors away; this check
   is the real boundary, because a layout can be reached without it. */
export default async function AdminLayout({ children }: LayoutProps<"/admin">) {
  const session = await requireAdmin();
  const { t } = await getI18n();

  return (
    <div className="bg-console text-console-ink flex min-h-dvh flex-col">
      <header className="border-console-rule bg-console/90 sticky top-0 z-40 border-b backdrop-blur-sm">
        <div className="flex h-16 items-center justify-between gap-4 px-5 sm:h-20 sm:px-7">
          <div className="flex items-baseline gap-3">
            <Link
              href="/admin"
              className="text-[22px] leading-none sm:text-[28px]"
              style={{ fontVariationSettings: '"wdth" 122, "wght" 700', letterSpacing: "0.02em" }}
            >
              AWAAZ
            </Link>
            <span className="type-eyebrow text-console-faint">{t.portal.admin.title}</span>
          </div>

          <div className="flex items-center gap-4 sm:gap-5">
            <span className="type-meta text-console-muted hidden md:inline">
              {t.common.city} · {t.console.subtitle}
            </span>
            <LiveUpdates />
            <ConsoleClock />
            <LanguageSwitcher dark />
          </div>
        </div>
      </header>

      <div className="flex flex-1 flex-col lg:flex-row">
        <aside className="border-console-rule flex shrink-0 flex-col gap-6 border-b px-3 py-3 lg:sticky lg:top-20 lg:h-[calc(100dvh-5rem)] lg:w-60 lg:border-e lg:border-b-0 lg:py-6">
          <AdminNav />

          <div className="border-console-rule mt-auto hidden space-y-3 border-t px-2 pt-4 lg:block">
            <div className="type-meta text-console-muted flex items-center gap-2">
              <UserRound className="size-3.5" />
              <span dir="ltr">{session.u}</span>
            </div>
            <p className="type-meta text-console-faint">
              {t.console.storage} ·{" "}
              {activeBackend() === "postgres" ? t.console.storagePostgres : t.console.storageMemory}
            </p>
            <form action={logout}>
              <button className="type-action text-console-muted hover:text-console-ink inline-flex items-center gap-2 text-[0.85rem] transition-colors">
                <LogOut className="size-3.5" />
                {t.portal.auth.signOut}
              </button>
            </form>
          </div>

          {/* On small screens the rail is a strip; sign-out stays reachable. */}
          <form action={logout} className="px-2 lg:hidden">
            <button className="type-meta text-console-faint hover:text-console-ink inline-flex items-center gap-2 transition-colors">
              <LogOut className="size-3.5" />
              {t.portal.auth.signOut} · <span dir="ltr">{session.u}</span>
            </button>
          </form>
        </aside>

        <div className="flex min-w-0 flex-1 flex-col">{children}</div>
      </div>
    </div>
  );
}
