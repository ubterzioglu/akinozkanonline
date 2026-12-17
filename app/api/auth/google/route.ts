import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

import { safeAdminPath } from "@/lib/admin-paths";
import {
  buildAuthorizationUrl,
  createOAuthFlow,
  getAuthOrigin,
  OAUTH_FLOW_COOKIE,
  OAUTH_FLOW_MAX_AGE_SECONDS,
  OAUTH_FLOW_PATH,
  serializeOAuthFlow
} from "@/lib/google-oauth";

export const dynamic = "force-dynamic";

export function GET(request: NextRequest): NextResponse {
  const flow = createOAuthFlow(safeAdminPath(request.nextUrl.searchParams.get("next")));
  const authorizationUrl = buildAuthorizationUrl(flow);

  if (!authorizationUrl) {
    return NextResponse.redirect(new URL("/admin?error=config", getAuthOrigin()));
  }

  const response = NextResponse.redirect(authorizationUrl);
  response.headers.set("cache-control", "no-store");
  response.cookies.set(OAUTH_FLOW_COOKIE, serializeOAuthFlow(flow), {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: OAUTH_FLOW_PATH,
    maxAge: OAUTH_FLOW_MAX_AGE_SECONDS
  });
  return response;
}
