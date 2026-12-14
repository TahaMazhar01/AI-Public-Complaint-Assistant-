import { ArrowRight, Search } from "lucide-react";
import Link from "next/link";
import { PriorityBadge, StatusPill } from "@/components/ui";
import { fmt } from "@/lib/i18n";
import { getI18n } from "@/lib/i18n/server";
import { DEPARTMENTS } from "@/lib/taxonomy";
import { listComplaints } from "@/lib/store";
import type { ComplaintStatus, DepartmentId, Priority } from "@/lib/types";
import { slaCountdown, slaProgress } from "@/lib/utils";

export const dynamic = "force-dynamic";
export const metadata = { title: "Case register" };

const STATUSES: ComplaintStatus[] = [
  "submitted",
  "routed",
  "acknowledged",
  "in_progress",
  "resolved",
  "rejected",
];
const PRIORITIES: Priority[] = ["P1", "P2", "P3", "P4"];
const PAGE = 200;

const pick = <T extends string>(v: unknown, allowed: readonly T[]): T | undefined =>
  typeof v === "string" && (allowed as readonly string[]).includes(v) ? (v as T) : undefined;

export default async function AdminRegister({ searchParams }: PageProps<"/admin/register">) {
  const sp = await searchParams;
  const q = typeof sp.q === "string" ? sp.q : "";
  const status = pick(sp.status, [...STATUSES, "open"] as const);
  const priority = pick(sp.priority, PRIORITIES);
  const dept = pick(sp.dept, Object.keys(DEPARTMENTS) as DepartmentId[]);
  const merged = sp.merged !== "0";

  const { t } = await getI18n();
  const r = t.portal.admin.register;

  const [everything, rows] = await Promise.all([
    listComplaints({ parentsOnly: !merged }),
    listComplaints({
      search: q,
      status: status ?? "all",
      priority: priority ?? "all",
      department: dept ?? "all",
      parentsOnly: !merged,
    }),
  ]);

  const select =
    "border-console-rule bg-console text-console-ink type-body h-11 border px-2.5 outline-none focus:border-console-ink";

  return (
    <main className="w-full flex-1 px-5 py-7 sm:px-7">
      <h1 className="type-h2">{r.heading}</h1>
      <p className="type-body text-console-muted mt-2">{r.lead}</p>

      {/* ── filters: a plain GET form, so every view is a shareable URL ── */}
      <form action="/admin/register" className="mt-6 flex flex-wrap items-end gap-3">
        <label className="flex flex-col gap-1.5">
          <span className="type-eyebrow text-console-faint">{t.common.search}</span>
          <div className="border-console-rule focus-within:border-console-ink flex h-11 items-center gap-2 border px-3 transition-colors">
            <Search className="text-console-faint size-3.5 shrink-0" />
            <input
              name="q"
              defaultValue={q}
              placeholder={t.console.searchPlaceholder}
              className="type-body placeholder:text-console-faint text-console-ink w-60 bg-transparent outline-none"
            />
          </div>
        </label>

        <label className="flex flex-col gap-1.5">
          <span className="type-eyebrow text-console-faint">{r.status}</span>
          <select name="status" defaultValue={status ?? ""} className={select}>
            <option value="">{r.any}</option>
            <option value="open">{r.open}</option>
            {STATUSES.map((s) => (
              <option key={s} value={s}>
                {t.status[s]}
              </option>
            ))}
          </select>
        </label>

        <label className="flex flex-col gap-1.5">
          <span className="type-eyebrow text-console-faint">{r.priority}</span>
          <select name="priority" defaultValue={priority ?? ""} className={select}>
            <option value="">{r.any}</option>
            {PRIORITIES.map((p) => (
              <option key={p} value={p}>
                {p} · {t.priority[p].label}
              </option>
            ))}
          </select>
        </label>

        <label className="flex flex-col gap-1.5">
          <span className="type-eyebrow text-console-faint">{r.authority}</span>
          <select name="dept" defaultValue={dept ?? ""} className={select}>
            <option value="">{r.any}</option>
            {Object.values(DEPARTMENTS).map((d) => (
              <option key={d.id} value={d.id}>
                {d.shortName}
              </option>
            ))}
          </select>
        </label>

        <label className="type-body text-console-muted flex h-11 items-center gap-2">
          {/* Unchecked boxes send nothing; the hidden field makes "off" explicit. */}
          <input type="hidden" name="merged" value="0" />
          <input
            type="checkbox"
            name="merged"
            value="1"
            defaultChecked={merged}
            className="accent-signal size-4"
          />
          {r.includeMerged}
        </label>

        <button className="bg-console-ink text-console hover:bg-signal type-action h-11 px-5 transition-colors">
          {r.apply}
        </button>
        <Link
          href="/admin/register"
          className="type-meta text-console-faint hover:text-console-ink flex h-11 items-center transition-colors"
        >
          {r.reset}
        </Link>
      </form>

      <p className="type-meta text-console-faint mt-5">
        {fmt(r.count, { n: rows.length, total: everything.length })}
      </p>

      {/* ── table ── */}
      <div className="border-console-rule mt-3 overflow-x-auto border">
        <table className="w-full min-w-[860px] border-collapse text-start">
          <thead>
            <tr className="border-console-rule text-console-faint border-b">
              {[
                t.console.colPriority,
                t.console.colCase,
                t.console.colAuthority,
                r.colStatus,
                r.colFiled,
                t.console.colTimeLeft,
              ].map((h) => (
                <th key={h} className="type-eyebrow px-4 py-2.5 text-start font-normal">
                  {h}
                </th>
              ))}
              <th className="w-8" />
            </tr>
          </thead>
          <tbody>
            {rows.slice(0, PAGE).map((c) => {
              const overdue =
                slaProgress(c.created_at, c.due_at) > 1 &&
                c.status !== "resolved" &&
                c.status !== "rejected";
              return (
                <tr
                  key={c.id}
                  className="border-console-rule hover:bg-console-raised group relative border-b transition-colors last:border-b-0"
                >
                  <td className="px-4 py-3 align-top">
                    <PriorityBadge priority={c.priority} withLabel={false} />
                  </td>
                  <td className="max-w-[26rem] px-4 py-3">
                    <Link
                      href={`/admin/cases/${c.tracking_id}`}
                      className="type-action block truncate after:absolute after:inset-0"
                    >
                      {t.category[c.category]}
                    </Link>
                    <div className="type-meta text-console-faint mt-1 truncate">
                      <span dir="ltr">{c.tracking_id}</span> · {c.neighbourhood ?? "—"}
                      {!c.is_cluster_parent && (
                        <span className="border-signal text-signal ms-2 border px-1">{r.merged}</span>
                      )}
                      {c.duplicate_count > 0 && (
                        <span className="text-signal ms-2">+{c.duplicate_count}</span>
                      )}
                    </div>
                  </td>
                  <td className="type-body text-console-muted px-4 py-3" dir="ltr">
                    {DEPARTMENTS[c.department_id].shortName}
                  </td>
                  <td className="px-4 py-3">
                    <StatusPill status={c.status} />
                  </td>
                  <td className="type-meta text-console-muted px-4 py-3 tabular-nums" dir="ltr">
                    {new Date(c.created_at).toLocaleString("en-GB", {
                      day: "2-digit",
                      month: "short",
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </td>
                  <td
                    className={`type-meta px-4 py-3 tabular-nums ${overdue ? "text-p1" : "text-console-muted"}`}
                    dir="ltr"
                  >
                    {c.status === "resolved" || c.status === "rejected"
                      ? t.console.closed
                      : overdue
                        ? `${slaCountdown(c.due_at).replace("OVERDUE ", "")} ${t.console.late}`
                        : slaCountdown(c.due_at)}
                  </td>
                  <td className="px-2 py-3">
                    <ArrowRight className="text-console-faint group-hover:text-console-ink size-3.5 transition-colors rtl:rotate-180" />
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>

        {rows.length === 0 && (
          <p className="type-body text-console-faint px-4 py-12 text-center">{r.empty}</p>
        )}
      </div>
    </main>
  );
}
