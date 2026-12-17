export const ADMIN_PATHS = [
  "/admin",
  "/admin/slots",
  "/admin/appointments",
  "/admin/blog",
  "/admin/pages"
] as const;

export type AdminPath = (typeof ADMIN_PATHS)[number];

export function safeAdminPath(value: string | null): AdminPath {
  return ADMIN_PATHS.find((path) => path === value) ?? "/admin";
}

export const SIGN_IN_ERRORS = {
  credentials: "The email or password is wrong, or there were too many attempts. Try again in 5 minutes.",
  expired: "The sign-in took too long. Try again.",
  cancelled: "Google sign-in was cancelled.",
  failed: "Google sign-in failed. Try again.",
  denied: "This Google account has no access to the admin panel.",
  config: "Google sign-in is not set up."
} as const;

export type SignInErrorCode = keyof typeof SIGN_IN_ERRORS;

export function readSignInError(code: string): string | undefined {
  return Object.hasOwn(SIGN_IN_ERRORS, code) ? SIGN_IN_ERRORS[code as SignInErrorCode] : undefined;
}
