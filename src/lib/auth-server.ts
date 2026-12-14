import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { ADMIN_COOKIE, verifySessionToken, type AdminSession } from "./auth";

/* Server-only helpers. proxy.ts turns signed-out visitors away before a
   page renders, but the proxy is an optimisation, not the boundary: every
   admin layout and every admin server action checks again here. */

export async function getAdminSession(): Promise<AdminSession | null> {
  const store = await cookies();
  return verifySessionToken(store.get(ADMIN_COOKIE)?.value);
}

/** For pages and layouts: send a signed-out visitor to the sign-in page. */
export async function requireAdmin(): Promise<AdminSession> {
  const session = await getAdminSession();
  if (!session) redirect("/admin/login");
  return session;
}
