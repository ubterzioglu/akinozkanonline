import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

import { signInGoogleAdmin } from "@/lib/admin-auth";
import { safeAdminPath } from "@/lib/admin-paths";
import type { SignInErrorCode } from "@/lib/admin-paths";
import {
  exchangeCodeForEmail,
  getAuthOrigin,
  OAUTH_FLOW_COOKIE,
  OAUTH_FLOW_PATH,
  parseOAuthFlow
} from "@/lib/google-oauth";
import { secureCompare } from "@/lib/secure-compare";

export const dynamic = "force-dynamic";

function redirectTo(path: string): NextResponse {
  const response = NextResponse.redirect(new URL(path, getAuthOrigin()));
  response.headers.set("cache-control", "no-store");
  response.cookies.set(OAUTH_FLOW_COOKIE, "", {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: OAUTH_FLOW_PATH,
    maxAge: 0
  });
  return response;
}

function fail(code: SignInErrorCode): NextResponse {
  return redirectTo(`/admin?error=${code}`);
}

export async function GET(request: NextRequest): Promise<NextResponse> {
  const params = request.nextUrl.searchParams;
  const flow = parseOAuthFlow(request.cookies.get(OAUTH_FLOW_COOKIE)?.value);

  if (!flow || !secureCompare(params.get("state") ?? "", flow.state)) return fail("expired");
  if (params.get("error")) return fail("cancelled");

  const code = params.get("code");
  const email = code ? await exchangeCodeForEmail(code, flow) : null;
  if (!email) return fail("failed");

  return (await signInGoogleAdmin(email)) ? redirectTo(safeAdminPath(flow.target)) : fail("denied");
}
