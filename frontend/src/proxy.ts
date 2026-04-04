import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function proxy(request: NextRequest) {
  const token = request.cookies.get("token")?.value;

  const { pathname } = request.nextUrl;

  // 👉 Protect blog route
  if (pathname.startsWith("/blog")) {
    if (!token) {
      //  No token → redirect to login
      return NextResponse.redirect(new URL("/login", request.url));
    }
  }

  // Prevent logged-in users from going to login again
  if (pathname.startsWith("/login") && token) {
    return NextResponse.redirect(new URL("/", request.url));
  }
  if (pathname.startsWith("/signup") && token) {
    return NextResponse.redirect(new URL("/", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/blog/:path*", "/login", "/signup"],
};
