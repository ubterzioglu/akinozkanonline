import { adminSignInAction } from "@/app/admin/_actions";
import { adminInputClass } from "@/app/admin/_components/form-classes";
import { GoogleSignIn } from "@/app/admin/_components/google-sign-in";
import { isPasswordSignInConfigured } from "@/lib/admin-auth";
import { isGoogleSignInConfigured } from "@/lib/google-oauth";

interface AdminGateProps {
  /** Admin path to reload after a successful sign-in (e.g. "/admin/slots"). */
  redirectTo: string;
  /** Heading shown above the sign-in options. */
  title?: string;
  /** Submit button label. */
  submitLabel?: string;
  /** Small label above the title (kicker). */
  eyebrow?: string;
  /** Supporting copy under the title. */
  description?: string;
  errorMessage?: string;
}

const DEFAULT_DESCRIPTION = "Yalnızca sitenin yöneticileri giriş yapabilir.";

/** Shows the sign-in methods that are set up. */
export function AdminGate({
  redirectTo,
  title = "Yönetim paneline giriş",
  submitLabel = "Giriş yap",
  eyebrow = "Yönetici girişi",
  description = DEFAULT_DESCRIPTION,
  errorMessage
}: AdminGateProps) {
  const signIn = adminSignInAction.bind(null, redirectTo);
  const hasGoogle = isGoogleSignInConfigured();
  const hasPassword = isPasswordSignInConfigured();

  return (
    <main className="page-shell min-h-screen px-4 py-6 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-3xl">
        <section className="rounded-[1.75rem] border border-line bg-mist px-6 py-8 sm:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-accent">
            {eyebrow}
          </p>
          <h1 className="mt-3 font-body text-[clamp(2rem,5vw,2.6rem)] font-semibold tracking-[-0.03em] text-ink">
            {title}
          </h1>
          <p className="mt-3 text-sm leading-7 text-ink/72 sm:text-base">
            {description}
          </p>
          {errorMessage ? (
            <p role="alert" className="mt-6 rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-300">
              {errorMessage}
            </p>
          ) : null}
          {hasGoogle ? <GoogleSignIn next={redirectTo} /> : null}
          {hasGoogle && hasPassword ? (
            <p className="mt-6 text-center text-xs font-medium text-ink/60">ya da şifrenizle girin</p>
          ) : null}
          {hasPassword ? (
            <form action={signIn} className="mt-8 space-y-4">
              <label className="block">
                <span className="mb-2 block text-sm font-medium text-ink">E-posta</span>
                <input type="email" name="email" autoComplete="username" required className={adminInputClass} />
              </label>
              <label className="block">
                <span className="mb-2 block text-sm font-medium text-ink">Şifre</span>
                <input
                  type="password"
                  name="password"
                  required
                  autoComplete="current-password"
                  className={adminInputClass}
                />
              </label>
              <button
                type="submit"
                className="inline-flex min-h-[46px] items-center justify-center rounded-full bg-accent px-5 py-3 text-sm font-semibold text-paper transition hover:bg-accent/95"
              >
                {submitLabel}
              </button>
            </form>
          ) : null}
          {hasGoogle || hasPassword ? null : (
            <p className="mt-8 text-sm text-ink/72">Giriş henüz kurulmadı.</p>
          )}
        </section>
      </div>
    </main>
  );
}
