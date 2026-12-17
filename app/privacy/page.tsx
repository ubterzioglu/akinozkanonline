import type { Metadata } from "next";
import Link from "next/link";

import { buildMetadata, SITE_LAST_UPDATED } from "@/lib/seo";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { SITE_DOMAIN } from "@/lib/site-url";

export const metadata: Metadata = buildMetadata({
  title: "Privacy Policy and Your GDPR Rights",
  description:
    `Privacy policy for ${SITE_DOMAIN} — what personal data is collected through appointments and analytics, how it is processed, and your GDPR rights.`,
  canonical: "/privacy",
  ogType: "website"
});

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="rounded-[1.35rem] border border-line/60 bg-white/80 px-6 py-6">
      <h2 className="mb-3 text-lg font-bold text-ink">{title}</h2>
      <div className="flex flex-col gap-3 text-sm leading-7 text-ink/70">{children}</div>
    </section>
  );
}

export default function PrivacyPage() {
  return (
    <div className="theme-dark">
      <SiteHeader />
    <main id="main-content" className="page-shell min-h-[70vh] px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
      <div className="mx-auto flex max-w-3xl flex-col gap-6">
        <header>
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-accent">Legal</p>
          <h1 className="mt-3 font-body text-[clamp(2.2rem,6vw,3rem)] font-light leading-[1.1] tracking-[-0.045em] text-ink">
            Privacy Policy
          </h1>
          <p className="mt-3 text-sm text-ink/55">
            Last updated: <time dateTime={SITE_LAST_UPDATED}>{SITE_LAST_UPDATED}</time>
          </p>
        </header>

        <Section title="Responsible party">
          <p>
            Akın Özkan, Istanbul, Turkey. Email:{" "}
            <a className="font-semibold text-accent" href="mailto:akin_ozkn@hotmail.com">
              akin_ozkn@hotmail.com
            </a>
            . This policy covers the website {SITE_DOMAIN}.
          </p>
        </Section>

        <Section title="Data we process">
          <p>
            <strong>Appointment requests:</strong> when you use the booking form, we store your
            name, email address, optional company, your selected time slot, and your message.
            This data is processed solely to arrange and follow up on the appointment
            (Art. 6(1)(b) GDPR) and is stored in this site&apos;s own database on the server that hosts it.
          </p>
          <p>
            <strong>Messages:</strong> contact form messages and booking alerts are sent by email via Resend. Your
            name, email address and message are passed to Resend for this purpose only.
          </p>
        </Section>

        <Section title="Cookies">
          <p>
            This site sets no analytics or advertising cookies. Only the admin sign-in uses a
            strictly necessary cookie, which expires after 8 hours. The site owner can sign in there with Google;
            visitors never need to sign in.
          </p>
        </Section>

        <Section title="Data retention">
          <p>
            Appointment data is kept until the purpose is fulfilled and legal
            retention periods no longer apply, then deleted on request or during routine
            cleanup.
          </p>
        </Section>

        <Section title="Your rights">
          <p>
            You have the right to access, rectification, erasure, restriction, data
            portability, and to object to processing of your personal data, as well as the
            right to lodge a complaint with a supervisory authority (Art. 15–21, 77 GDPR).
            Contact:{" "}
            <a className="font-semibold text-accent" href="mailto:akin_ozkn@hotmail.com">
              akin_ozkn@hotmail.com
            </a>
            .
          </p>
        </Section>

        <Section title="Security">
          <p>
            To report a security vulnerability, see{" "}
            <a
              className="font-semibold text-accent"
              href="/.well-known/security.txt"
            >
              security.txt
            </a>
            .
          </p>
        </Section>

        <p className="text-sm text-ink/55">
          <Link href="/" className="font-semibold text-accent transition hover:opacity-80">
            ← Back to portfolio
          </Link>
        </p>
      </div>
    </main>
      <SiteFooter />
    </div>
  );
}
