"use client";

import { Building2, ClipboardList, LayoutDashboard, ListChecks, Map } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { useI18n } from "../LocaleProvider";

const ITEMS = [
  { href: "/admin", key: "overview", icon: LayoutDashboard },
  { href: "/admin/queue", key: "queue", icon: ListChecks },
  { href: "/admin/register", key: "register", icon: ClipboardList },
  { href: "/admin/authorities", key: "authorities", icon: Building2 },
  { href: "/admin/map", key: "map", icon: Map },
] as const;

/* A case page belongs to the queue: that is where an officer came from
   and where the back link goes. */
function isActive(pathname: string, href: string) {
  if (href === "/admin") return pathname === "/admin";
  if (href === "/admin/queue") return pathname.startsWith("/admin/queue") || pathname.startsWith("/admin/cases");
  return pathname.startsWith(href);
}

export default function AdminNav() {
  const { t } = useI18n();
  const pathname = usePathname();

  return (
    <nav className="flex gap-1 overflow-x-auto [scrollbar-width:none] lg:flex-col lg:overflow-visible">
      {ITEMS.map(({ href, key, icon: Icon }) => {
        const active = isActive(pathname, href);
        return (
          <Link
            key={href}
            href={href}
            aria-current={active ? "page" : undefined}
            className={cn(
              "flex h-11 shrink-0 items-center gap-3 border-s-2 px-3.5 transition-colors",
              active
                ? "border-signal bg-console-raised text-console-ink"
                : "text-console-muted hover:text-console-ink hover:bg-console-raised/60 border-transparent",
            )}
          >
            <Icon className="size-4 shrink-0" />
            <span className="type-action text-[0.9rem] whitespace-nowrap">{t.portal.admin.nav[key]}</span>
          </Link>
        );
      })}
    </nav>
  );
}
