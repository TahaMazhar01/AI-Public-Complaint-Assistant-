"use client";

import { Loader2, Lock } from "lucide-react";
import { useActionState } from "react";
import { login, type LoginState } from "@/app/admin/actions";
import { fmt } from "@/lib/i18n";
import { useI18n } from "../LocaleProvider";

export default function LoginForm({ next, configured }: { next: string; configured: boolean }) {
  const { t } = useI18n();
  const a = t.portal.auth;
  const [state, action, pending] = useActionState<LoginState, FormData>(login, { error: null });

  const error =
    !configured || state.error === "notConfigured"
      ? a.notConfigured
      : state.error === "invalid"
        ? a.invalid
        : state.error === "locked"
          ? fmt(a.locked, { n: state.minutes ?? 15 })
          : null;

  return (
    <form action={action} className="mt-8 space-y-5">
      <input type="hidden" name="next" value={next} />

      <label className="block">
        <span className="type-eyebrow text-console-faint">{a.username}</span>
        <input
          name="username"
          autoComplete="username"
          required
          dir="ltr"
          className="border-console-rule focus:border-console-ink text-console-ink type-body mt-2 block h-12 w-full border bg-transparent px-3 outline-none transition-colors"
        />
      </label>

      <label className="block">
        <span className="type-eyebrow text-console-faint">{a.password}</span>
        <input
          name="password"
          type="password"
          autoComplete="current-password"
          required
          dir="ltr"
          className="border-console-rule focus:border-console-ink text-console-ink type-body mt-2 block h-12 w-full border bg-transparent px-3 outline-none transition-colors"
        />
      </label>

      {error && (
        <p role="alert" className="border-p1 bg-p1/10 type-body text-console-ink border px-3 py-2.5">
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={pending || !configured}
        className="bg-console-ink text-console hover:bg-signal inline-flex h-12 w-full items-center justify-center gap-2 transition-colors disabled:opacity-50"
      >
        {pending ? <Loader2 className="size-4 animate-spin" /> : <Lock className="size-4" />}
        <span className="type-action">{a.submit}</span>
      </button>
    </form>
  );
}
