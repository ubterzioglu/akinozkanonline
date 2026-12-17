import "server-only";

import { cookies } from "next/headers";

import { checkRateLimit, getClientIp } from "@/lib/rate-limit";
import { deriveSessionToken, secureCompare, verifySessionToken } from "@/lib/secure-compare";

const ADMIN_ACCESS_COOKIE = "akinozkan_admin_access";
const ADMIN_LABEL = "board:admin";
const ADMIN_PATH = "/admin";
const SESSION_MAX_AGE_SECONDS = 60 * 60 * 8;

async function setAdminCookie(value: string, maxAge: number): Promise<void> {
  const cookieStore = await cookies();
  cookieStore.set(ADMIN_ACCESS_COOKIE, value, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: ADMIN_PATH,
    maxAge
  });
}

interface AdminCredentials {
  email: string;
  password: string;
}

function getAdminCredentials(): AdminCredentials | null {
  const email = process.env.ADMIN_EMAIL?.trim().toLowerCase();
  const password = process.env.ADMIN_PASSWORD?.trim();
  return email && password ? { email, password } : null;
}

function sessionLabel(email: string): string {
  return `${ADMIN_LABEL}:${email}`;
}

export async function isAdminAuthenticated(): Promise<boolean> {
  const cookieStore = await cookies();
  const credentials = getAdminCredentials();
  if (!credentials) return false;
  const token = cookieStore.get(ADMIN_ACCESS_COOKIE)?.value ?? "";
  return token.length > 0 && verifySessionToken(token, credentials.password, sessionLabel(credentials.email));
}

export async function signInAdmin(email: string, password: string): Promise<boolean> {
  const credentials = getAdminCredentials();
  if (!credentials) return false;
  if (!checkRateLimit(`admin:${await getClientIp()}`)) return false;
  const emailMatches = secureCompare(email.trim().toLowerCase(), credentials.email);
  const passwordMatches = secureCompare(password.trim(), credentials.password);
  if (!emailMatches || !passwordMatches) return false;
  await setAdminCookie(
    deriveSessionToken(credentials.password, sessionLabel(credentials.email)),
    SESSION_MAX_AGE_SECONDS
  );
  return true;
}

export async function signOutAdmin(): Promise<void> {
  await setAdminCookie("", 0);
}
