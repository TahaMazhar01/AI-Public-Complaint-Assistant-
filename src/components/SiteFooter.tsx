import { Phone } from "lucide-react";
import Link from "next/link";
import { getI18n } from "@/lib/i18n/server";

/* The citizen footer. The emergency line is first because the one
   thing Awaaz must never do is delay a call to 1122. The staff
   sign-in sits here, small, so it is findable but never in a
   citizen's way. */
export default async function SiteFooter() {
  const { t } = await getI18n();
  const f = t.portal.footer;

  return (
    <footer className="rule-t bg-paper-sunk">
      <div className="mx-auto flex max-w-[1400px] flex-col gap-4 px-5 py-6 sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <div className="space-y-1.5">
          <p className="type-body text-ink inline-flex items-start gap-2">
            <Phone className="text-p1 mt-1 size-3.5 shrink-0" />
            {f.emergency}
          </p>
          <p className="type-meta text-ink-faint">{f.about}</p>
        </div>
        <Link
          href="/admin/login"
          className="type-meta text-ink-faint hover:text-ink shrink-0 underline-offset-4 transition-colors hover:underline"
        >
          {f.staff}
        </Link>
      </div>
    </footer>
  );
}
