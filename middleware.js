import { NextResponse } from "next/server";

const PROTECTED_PREFIXES = ["/dashboard","/courses","/evaluations","/resources","/profile","/certificate"];

export function middleware(req) {
  const { pathname } = req.nextUrl;
  const isProtected = PROTECTED_PREFIXES.some((p) => pathname === p || pathname.startsWith(p + "/"));
  if (!isProtected) return NextResponse.next();

  const session = req.cookies.get("rapidu_session")?.value;
  if (session === "1") return NextResponse.next();

  const url = req.nextUrl.clone();
  url.pathname = "/login";
  url.searchParams.set("next", pathname);
  return NextResponse.redirect(url);
}

export const config = {
  matcher: ["/dashboard/:path*","/courses/:path*","/evaluations/:path*","/resources/:path*","/profile/:path*","/certificate/:path*"]
};
