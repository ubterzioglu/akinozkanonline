import "server-only";

import { createHash, randomBytes } from "node:crypto";

import { getSessionSecret } from "@/lib/admin-auth";
import { toErrorMessage } from "@/lib/error-message";
import { SITE_URL } from "@/lib/site-url";

export const OAUTH_FLOW_COOKIE = "akinozkan_google_oauth";
export const OAUTH_FLOW_PATH = "/api/auth/google";
export const OAUTH_FLOW_MAX_AGE_SECONDS = 60 * 10;

const AUTHORIZATION_ENDPOINT = "https://accounts.google.com/o/oauth2/v2/auth";
const TOKEN_ENDPOINT = "https://oauth2.googleapis.com/token";
const ISSUERS: readonly string[] = ["https://accounts.google.com", "accounts.google.com"];
const DEVELOPMENT_ORIGIN = "http://localhost:3000";
const REQUEST_TIMEOUT_MS = 10_000;

interface GoogleCredentials {
  clientId: string;
  clientSecret: string;
}

export interface OAuthFlow {
  state: string;
  nonce: string;
  verifier: string;
  target: string;
}

function getCredentials(): GoogleCredentials | null {
  const clientId = process.env.GOOGLE_CLIENT_ID?.trim();
  const clientSecret = process.env.GOOGLE_CLIENT_SECRET?.trim();
  if (!clientId || !clientSecret || !getSessionSecret()) return null;
  return { clientId, clientSecret };
}

export function isGoogleSignInConfigured(): boolean {
  return getCredentials() !== null;
}

export function getAuthOrigin(): string {
  return process.env.NODE_ENV === "production" ? SITE_URL : DEVELOPMENT_ORIGIN;
}

function getRedirectUri(): string {
  return `${getAuthOrigin()}${OAUTH_FLOW_PATH}/callback`;
}

export function createOAuthFlow(target: string): OAuthFlow {
  const token = () => randomBytes(32).toString("base64url");
  return { state: token(), nonce: token(), verifier: token(), target };
}

export function serializeOAuthFlow(flow: OAuthFlow): string {
  return [flow.state, flow.nonce, flow.verifier, flow.target].join("|");
}

export function parseOAuthFlow(value: string | undefined): OAuthFlow | null {
  const [state, nonce, verifier, target] = value?.split("|") ?? [];
  return state && nonce && verifier && target ? { state, nonce, verifier, target } : null;
}

export function buildAuthorizationUrl(flow: OAuthFlow): string | null {
  const credentials = getCredentials();
  if (!credentials) return null;
  const params = new URLSearchParams({
    client_id: credentials.clientId,
    redirect_uri: getRedirectUri(),
    response_type: "code",
    scope: "openid email",
    state: flow.state,
    nonce: flow.nonce,
    code_challenge: createHash("sha256").update(flow.verifier).digest("base64url"),
    code_challenge_method: "S256",
    prompt: "select_account"
  });
  return `${AUTHORIZATION_ENDPOINT}?${params.toString()}`;
}

function readVerifiedEmail(idToken: string, clientId: string, nonce: string): string | null {
  const payload = idToken.split(".")[1];
  if (!payload) return null;
  const claims = JSON.parse(Buffer.from(payload, "base64url").toString("utf8")) as Record<
    string,
    unknown
  >;
  const isTrusted =
    typeof claims.iss === "string" &&
    ISSUERS.includes(claims.iss) &&
    claims.aud === clientId &&
    claims.nonce === nonce &&
    typeof claims.exp === "number" &&
    claims.exp > Date.now() / 1000 &&
    claims.email_verified === true;
  if (!isTrusted || typeof claims.email !== "string") return null;
  const email = claims.email.trim().toLowerCase();
  return email && !email.includes("|") ? email : null;
}

export async function exchangeCodeForEmail(code: string, flow: OAuthFlow): Promise<string | null> {
  const credentials = getCredentials();
  if (!credentials) return null;
  try {
    const response = await fetch(TOKEN_ENDPOINT, {
      method: "POST",
      cache: "no-store",
      signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
      body: new URLSearchParams({
        code,
        client_id: credentials.clientId,
        client_secret: credentials.clientSecret,
        redirect_uri: getRedirectUri(),
        grant_type: "authorization_code",
        code_verifier: flow.verifier
      })
    });
    if (!response.ok) {
      console.error("Google token exchange failed with status", response.status);
      return null;
    }
    const body = (await response.json()) as { id_token?: unknown };
    return typeof body.id_token === "string"
      ? readVerifiedEmail(body.id_token, credentials.clientId, flow.nonce)
      : null;
  } catch (error) {
    console.error("Google token exchange failed:", toErrorMessage(error, "Unknown error"));
    return null;
  }
}
