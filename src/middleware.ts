import { getToken } from "next-auth/jwt";
import { NextResponse, NextRequest } from "next/server";

const ROUTES_PUBLIC = ["/sign-in"];
export async function middleware(request: NextRequest) {
  const pathname = request.nextUrl.pathname;
  const isPublicRoute = ROUTES_PUBLIC.includes(pathname);
  const token = await getToken({
    req: request,
    secret: process.env.NEXTAUTH_SECRET,
  });

  if (!isPublicRoute && !token?.accessToken) {
    const cloneUrl = request.nextUrl.clone();
    cloneUrl.pathname = "/sign-in";
    return NextResponse.redirect(cloneUrl);
  }

  if (isPublicRoute && token?.accessToken) {
    const cloneUrl = request.nextUrl.clone();
    cloneUrl.pathname = "/";
    return NextResponse.redirect(cloneUrl);
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico, sitemap.xml, robots.txt (metadata files)
     */
    "/((?!api|_next/static|_next/image|favicon.ico|.*\\.svg|sitemap.xml|robots.txt).*)",
  ],
};
