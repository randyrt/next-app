import { NextResponse, type NextRequest } from "next/server";

export function proxy(request: NextRequest) {
  let pathname: string;

  try {
    pathname = decodeURIComponent(request.nextUrl.pathname);
  } catch {
    return NextResponse.next();
  }

  if (pathname === "/àpropos") {
    return NextResponse.redirect(new URL("/about", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: "/%C3%A0propos",
};
