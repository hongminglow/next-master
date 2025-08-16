import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const locales = ["en", "zh"];

export function middleware(request: NextRequest) {
  const token = request.cookies.get("token")?.value;
  const { pathname } = request.nextUrl;

  console.log(
    `Middleware: ${pathname}, Token: ${token ? "exists" : "missing"}`
  );

  const pathnameHasLocale = locales.some(
    (locale) => pathname.startsWith(`/${locale}/`) || pathname === `/${locale}`
  );

  // force bypass middleware
  return NextResponse.next();

  if (pathnameHasLocale) return;

  // redirect if there is no locale
  request.nextUrl.pathname = `/en${pathname}`;
  return NextResponse.redirect(request.nextUrl);

  // Define protected routes
  const protectedRoutes = ["/en/dashboard"];

  // If accessing protected route without token, redirect to login
  if (protectedRoutes.some((route) => pathname.startsWith(route)) && !token) {
    console.log("Redirecting to login - no token");
    return NextResponse.redirect(new URL("/en/login", request.url));
  }

  // If accessing login page with valid token, redirect to dashboard
  if (pathname === "/en/login" && token) {
    console.log("Redirecting to dashboard - has token");
    return NextResponse.redirect(new URL("/en/dashboard", request.url));
  }

  // Redirect root to login if no token, otherwise to dashboard
  if (pathname === "/") {
    if (token) {
      return NextResponse.redirect(new URL("/en/dashboard", request.url));
    } else {
      return NextResponse.redirect(new URL("/en/login", request.url));
    }
  }

  return NextResponse.next();
}

// Configure which routes the middleware should run on
export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico).*)"],
};
