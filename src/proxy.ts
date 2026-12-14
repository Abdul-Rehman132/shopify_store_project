import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";
import { AUTH_COOKIE_NAME, verifyAuthToken } from "./lib/auth-jwt";

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  if (
    pathname.startsWith("/api/auth/") ||
    pathname.startsWith("/_next/") ||
    pathname.startsWith("/images/") ||
    pathname === "/favicon.ico" ||
    /\.[^/]+$/.test(pathname)
  ) {
    return NextResponse.next();
  }

  const isAuthPage = pathname === "/login" || pathname === "/register";
  const token = request.cookies.get(AUTH_COOKIE_NAME)?.value;
  const claims = token ? verifyAuthToken(token) : null;

  if (pathname.startsWith("/api/") && !claims) {
    return NextResponse.json({ error: "Authentication is required." }, { status: 401 });
  }
  if (!claims && !isAuthPage && pathname !== "/") {
    return NextResponse.redirect(new URL("/register", request.url));
  }
  if (claims && isAuthPage) {
    return NextResponse.redirect(new URL("/", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
