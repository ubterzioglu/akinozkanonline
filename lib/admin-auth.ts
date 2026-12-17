import "server-only";

import { cookies } from "next/headers";

import { checkRateLimit, getClientIp } from "@/lib/rate-limit";
import { deriveSessionToken, secureCompare, verifySessionToken } from "@/lib/secure-compare";

const ADMIN_ACCESS_COOKIE = "akinozkan_admin_access";
const ADMIN_LABEL = "board:admin";
const SESSION_MAX_AGE_SECONDS = 60 * 60 * 8;
const MIN_SESSION_SECRET_LENGTH = 32;

function getAdminEmail(): string {
  return process.env.ADMIN_EMAIL?.trim().toLowerCase() ?? "";
}

function getAdminPassword(): string {
  return process.env.ADMIN_PASSWORD?.trim() ?? "";
}

/** Signs every admin session. Without it nobody can sign in. */
export function getSessionSecret(): string {
  const secret = process.env.AUTH_SESSION_SECRET?.trim() ?? "";
  return secret.length >= MIN_SESSION_SECRET_LENGTH ? secret : "";
}

/** The password is part of the key, so changing either value signs everyone out. */
function getSigningKey(): string {
  const secret = getSessionSecret();
  return secret ? JSON.stringify([secret, getAdminPassword()]) : "";
}

function isWithinSessionLifetime(expiresAt: string): boolean {
  if (!/^\d+$/.test(expiresAt)) return false;
  const secondsLeft = Number(expiresAt) - Date.now() / 1000;
  return secondsLeft > 0 && secondsLeft <= SESSION_MAX_AGE_SECONDS;
}

function sessionLabel(email: string, expiresAt: string): string {
  return `${ADMIN_LABEL}:${email}:${expiresAt}`;
}

async function setAdminCookie(value: string, maxAge: number): Promise<void> {
  const cookieStore = await cookies();
  cookieStore.set(ADMIN_ACCESS_COOKIE, value, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/admin",
    maxAge
  });
}

async function startSession(email: string): Promise<boolean> {
  const signingKey = getSigningKey();
  if (!signingKey) return false;
  const expiresAt = String(Math.floor(Date.now() / 1000) + SESSION_MAX_AGE_SECONDS);
  const signature = deriveSessionToken(signingKey, sessionLabel(email, expiresAt));
  await setAdminCookie(`${expiresAt}.${signature}`, SESSION_MAX_AGE_SECONDS);
  return true;
}

export async function isAdminAuthenticated(): Promise<boolean> {
  const cookieStore = await cookies();
  const email = getAdminEmail();
  const signingKey = getSigningKey();
  if (!email || !signingKey) return false;

  const [expiresAt = "", signature = ""] = (cookieStore.get(ADMIN_ACCESS_COOKIE)?.value ?? "").split(".");
  return isWithinSessionLifetime(expiresAt) && verifySessionToken(signature, signingKey, sessionLabel(email, expiresAt));
}

export function isPasswordSignInConfigured(): boolean {
  return getAdminEmail() !== "" && getAdminPassword() !== "" && getSessionSecret() !== "";
}

export async function signInAdmin(email: string, password: string): Promise<boolean> {
  if (!isPasswordSignInConfigured()) return false;
  if (!checkRateLimit(`admin:${await getClientIp()}`)) return false;
  const adminEmail = getAdminEmail();
  const emailMatches = secureCompare(email.trim().toLowerCase(), adminEmail);
  const passwordMatches = secureCompare(password.trim(), getAdminPassword());
  return emailMatches && passwordMatches ? startSession(adminEmail) : false;
}

/** `email` must already be verified by Google. Only the admin address gets a session. */
export async function signInGoogleAdmin(email: string): Promise<boolean> {
  const adminEmail = getAdminEmail();
  if (!adminEmail || !secureCompare(email, adminEmail)) return false;
  return startSession(adminEmail);
}

export async function signOutAdmin(): Promise<void> {
  await setAdminCookie("", 0);
}
