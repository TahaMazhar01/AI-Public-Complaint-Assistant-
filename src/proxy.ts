import { NextResponse, type NextRequest } from "next/server";
import { ADMIN_COOKIE, verifySessionToken } from "@/lib/auth";

/* ============================================================
   ROUTE GUARD
   Everything under /admin is for staff. A signed-out visitor is
   sent to the sign-in page and brought back afterwards. The old
   /console addresses redirect to their new homes so bookmarks
   and QR posters printed for officers keep working.

   This is the fast path only: admin layouts and server actions
   verify the session again (src/lib/auth-server.ts).
   ============================================================ */

export function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;

  if (pathname === "/console" || pathname.startsWith("/console/")) {
    const rest = pathname.slice("/console".length);
    const target = rest ? `/admin/cases${rest}` : "/admin/queue";
    return NextResponse.redirect(new URL(`${target}${rest ? "" : search}`, request.url));
  }

  const session = verifySessionToken(request.cookies.get(ADMIN_COOKIE)?.value);

  if (pathname === "/admin/login") {
    return session
      ? NextResponse.redirect(new URL("/admin", request.url))
      : NextResponse.next();
  }

  if (!session) {
    const login = new URL("/admin/login", request.url);
    login.searchParams.set("next", `${pathname}${search}`);
    return NextResponse.redirect(login);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin", "/admin/:path*", "/console", "/console/:path*"],
};
