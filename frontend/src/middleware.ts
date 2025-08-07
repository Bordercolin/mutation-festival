import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { getUserMeLoader } from "@/app/data/services/get-user-me-loader";

export async function middleware(request: NextRequest) {
  const user = await getUserMeLoader();
  const currentPath = request.nextUrl.pathname;

  // Skip middleware for static assets
  if (currentPath.startsWith("/fonts") || currentPath.startsWith("/assets")) {
    return NextResponse.next();
  }

  // Redirect unauthenticated users trying to access protected routes
  if (!user.ok) {
    if (currentPath === "/dashboard" || currentPath === "/program/create") {
      return NextResponse.redirect(new URL("/login", request.url));
    }
  }

  // Additional check for the /program/create route
  if (!user.data.role || currentPath.startsWith("/program/create") && user.data.role.name !== "Artist" ) {
    return NextResponse.redirect(new URL("/", request.url));
  }

  // Add pathname to request cookies
  const response = NextResponse.next();
  response.cookies.set("pathname", currentPath);
  return response;
}

export const config = {
  matcher: [
    "/dashboard",
    "/program/create",
  ],
};