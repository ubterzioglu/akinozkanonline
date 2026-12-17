export const ADMIN_PATHS = [
  "/admin",
  "/admin/slots",
  "/admin/appointments",
  "/admin/blog",
  "/admin/pages",
  "/admin/help"
] as const;

export type AdminPath = (typeof ADMIN_PATHS)[number];

export function safeAdminPath(value: string | null): AdminPath {
  return ADMIN_PATHS.find((path) => path === value) ?? "/admin";
}

export const SIGN_IN_ERRORS = {
  credentials: "E-posta ya da şifre yanlış veya çok fazla deneme yapıldı. 5 dakika sonra tekrar deneyin.",
  expired: "Giriş çok uzun sürdü. Tekrar deneyin.",
  cancelled: "Google ile giriş iptal edildi.",
  failed: "Google ile giriş başarısız oldu. Tekrar deneyin.",
  denied: "Bu Google hesabının yönetim paneline erişimi yok.",
  config: "Google ile giriş henüz kurulmadı."
} as const;

export type SignInErrorCode = keyof typeof SIGN_IN_ERRORS;

export function readSignInError(code: string): string | undefined {
  return Object.hasOwn(SIGN_IN_ERRORS, code) ? SIGN_IN_ERRORS[code as SignInErrorCode] : undefined;
}
