import { NextResponse, type NextRequest } from "next/server";
import { updateSession } from "@/lib/supabase/proxy";

export async function proxy(request: NextRequest) {
  // Previously sent signup messages can still return to the site root with a PKCE code.
  const code = request.nextUrl.searchParams.get("code");
  if (request.nextUrl.pathname === "/" && code && code.length <= 200) {
    const url = new URL("/auth/confirm", request.url);
    url.search = new URLSearchParams({ code, next: "/map" }).toString();
    const response = NextResponse.redirect(url);
    response.headers.set("Cache-Control", "private, no-store");
    return response;
  }
  return updateSession(request);
}

export const config = {
  matcher: ["/((?!fonts/|_next/static|_next/image|favicon.ico|robots\\.txt$|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico)$).*)"],
};
