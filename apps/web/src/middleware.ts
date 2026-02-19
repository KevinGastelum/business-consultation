/**
 * RBAC middleware for Next.js App Router.
 */
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { verifyToken } from "./lib/jwt";

const publicPaths = ["/", "/login", "/register", "/pricing", "/contact", "/blog", "/case-studies"];
const nichePathPattern = /^\/niches\//;
const adminPaths = /^\/admin/;
const portalPaths = /^\/portal/;
const apiAuthPaths = /^\/api\/auth/;

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Allow public paths
  if (publicPaths.includes(pathname) || nichePathPattern.test(pathname) || apiAuthPaths.test(pathname)) {
    return NextResponse.next();
  }

  // Allow static files and Next.js internals
  if (pathname.startsWith("/_next") || pathname.startsWith("/favicon") || pathname.includes(".")) {
    return NextResponse.next();
  }

  // Verify session for protected routes
  const token = request.cookies.get("bjobs_session")?.value;
  if (!token) {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  const payload = await verifyToken(token);
  if (!payload) {
    const response = NextResponse.redirect(new URL("/login", request.url));
    response.cookies.delete("bjobs_session");
    return response;
  }

  // Admin routes — only ADMIN and STAFF
  if (adminPaths.test(pathname)) {
    if (!["ADMIN", "STAFF"].includes(payload.role)) {
      return NextResponse.redirect(new URL("/portal/dashboard", request.url));
    }
  }

  // Portal routes — any authenticated user
  if (portalPaths.test(pathname)) {
    // All authenticated roles can access portal
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
