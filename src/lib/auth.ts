import { createHash, createHmac, timingSafeEqual } from "node:crypto";

/* ============================================================
   STAFF AUTHENTICATION
   Only the people who receive complaints sign in. Citizens never
   do: many of them cannot read a form, and a login page in front
   of the intake would turn them away.

   One staff account, set in the server environment. The session
   is a signed cookie (HMAC-SHA256) holding the username and an
   expiry, so there is nothing to store and nothing to look up.
   Shared by proxy.ts and server code, so it uses node:crypto
   only and never touches next/headers.
   ============================================================ */

export const ADMIN_COOKIE = "awaaz_admin";
export const SESSION_HOURS = 12;

export interface AdminSession {
  u: string;
  exp: number;
}

export function adminConfigured(): boolean {
  return Boolean(process.env.ADMIN_USERNAME && process.env.ADMIN_PASSWORD);
}

/** The signing key. A dedicated secret when one is set; otherwise one
    derived from the password, so changing the password also signs
    every existing session out. */
function signingKey(): string | null {
  if (process.env.ADMIN_SESSION_SECRET) return process.env.ADMIN_SESSION_SECRET;
  if (!process.env.ADMIN_PASSWORD) return null;
  return createHash("sha256").update(`awaaz-session:${process.env.ADMIN_PASSWORD}`).digest("hex");
}

/** Compare as fixed-length digests, so neither the length nor the
    content of the real value leaks through timing. */
function safeEqual(a: string, b: string): boolean {
  const ha = createHash("sha256").update(a).digest();
  const hb = createHash("sha256").update(b).digest();
  return timingSafeEqual(ha, hb);
}

export function checkCredentials(username: string, password: string): boolean {
  const u = process.env.ADMIN_USERNAME;
  const p = process.env.ADMIN_PASSWORD;
  if (!u || !p) return false;
  // Evaluate both, always, so a wrong username takes as long as a wrong password.
  const okUser = safeEqual(username.trim(), u);
  const okPass = safeEqual(password, p);
  return okUser && okPass;
}

function sign(payload: string, key: string): string {
  return createHmac("sha256", key).update(payload).digest("base64url");
}

export function createSessionToken(username: string): string {
  const key = signingKey();
  if (!key) throw new Error("Staff sign-in is not configured.");
  const session: AdminSession = {
    u: username,
    exp: Date.now() + SESSION_HOURS * 3600_000,
  };
  const payload = Buffer.from(JSON.stringify(session)).toString("base64url");
  return `${payload}.${sign(payload, key)}`;
}

export function verifySessionToken(token: string | undefined | null): AdminSession | null {
  if (!token) return null;
  const key = signingKey();
  if (!key) return null;

  const dot = token.indexOf(".");
  if (dot < 1) return null;
  const payload = token.slice(0, dot);
  const sig = token.slice(dot + 1);
  if (!safeEqual(sig, sign(payload, key))) return null;

  try {
    const session = JSON.parse(Buffer.from(payload, "base64url").toString("utf8")) as AdminSession;
    if (typeof session.u !== "string" || typeof session.exp !== "number") return null;
    if (session.exp < Date.now()) return null;
    return session;
  } catch {
    return null;
  }
}

/** Only same-site paths under /admin may be returned to after sign-in.
    Anything else (an absolute URL, //evil.example) goes to the overview. */
export function safeNext(next: unknown): string {
  if (typeof next !== "string") return "/admin";
  if (!next.startsWith("/admin") || next.startsWith("//") || next.includes("\\")) return "/admin";
  if (next.startsWith("/admin/login")) return "/admin";
  return next;
}
