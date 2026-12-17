import { randomUUID } from "node:crypto";

import Link from "next/link";

import { BookingForm } from "@/components/appointment/booking-form";
import { ContactMessageForm } from "@/components/contact-message-form";
import { HeroSection } from "@/components/hero-section";
import { HtmlLang } from "@/components/html-lang";
import { JsonLd } from "@/components/json-ld";
import { LandingHeader } from "@/components/landing-header";
import { SectionIntro } from "@/components/section-intro";
import { bookingCopy } from "@/content/booking-copy";
import { contactFormCopy } from "@/content/contact-form";
import { landingUi, type LandingLocale } from "@/content/landing-ui";
import { localePaths } from "@/content/locales";
import { contactItems } from "@/content/profile";
import { siteMeta } from "@/content/site";
import { buildWebPageSchema } from "@/lib/structured-data";
import { EMPTY_BOOKING_VALUES, type AppointmentSlot, type BookingFormState } from "@/types/appointment";
import { EMPTY_CONTACT_VALUES, type ContactFormState } from "@/types/contact";
import type { LandingPageContent, SharedContent } from "@/types/page-content";

interface LandingPageProps {
  locale: LandingLocale;
  content: LandingPageContent;
  shared: SharedContent;
  showForm: boolean;
  action: (state: ContactFormState, formData: FormData) => Promise<ContactFormState>;
  slots: AppointmentSlot[];
  bookingAction: (state: BookingFormState, formData: FormData) => Promise<BookingFormState>;
}

export function LandingPage({ locale, content, shared, showForm, action, slots, bookingAction }: Readonly<LandingPageProps>) {
  const ui = landingUi[locale];
  const cvLinks = ui.cvLabels
    .map((link) => ({
      ...link,
      href: link.languageCode === "TR" ? shared.cvFiles.turkishUrl : shared.cvFiles.englishUrl
    }))
    .filter((link) => link.href.length > 0);
  const directContacts = Object.entries(ui.contactLabels).flatMap(([label, translated]) =>
    contactItems.filter((item) => item.label === label).map((item) => ({ ...item, label: translated }))
  );
  const contactEmail = contactItems.find((item) => item.label === "Email")?.value;
  const initialState: ContactFormState = {
    status: "idle",
    submissionId: randomUUID(),
    values: EMPTY_CONTACT_VALUES
  };

  return (
    <main id="main-content" lang={locale} className="page-shell theme-dark">
      <HtmlLang lang={locale} />
      <JsonLd
        id={`json-ld-${locale}`}
        schema={buildWebPageSchema({
          path: localePaths[locale],
          name: content.seo.title,
          description: content.seo.description,
          inLanguage: locale
        })}
      />
      <LandingHeader locale={locale} />
      <HeroSection content={content.hero} ui={ui.hero} cvLinks={cvLinks} />

      <section id={ui.profile.id} className="scroll-mt-24 py-20 sm:py-28">
        <div className="site-container">
          <SectionIntro eyebrow={content.profile.eyebrow} title={content.profile.title} emphasis={content.profile.emphasis} />
          <div className="mt-12 grid gap-12 lg:grid-cols-2 lg:gap-16">
            <div className="max-w-xl space-y-5 text-lg leading-relaxed text-ink/75">
              {content.profile.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            <div>
              <h3 className="text-lg font-semibold text-ink">{content.profile.stationsTitle}</h3>
              <ul className="mt-5 border-t border-line">
                {content.profile.stations.map((station) => (
                  <li key={`${station.period}-${station.role}`} className="grid gap-1 border-b border-line py-4 sm:grid-cols-[11rem_minmax(0,1fr)] sm:gap-6">
                    <span className="text-base tabular-nums text-ink/70">{station.period}</span>
                    <span>
                      <span className="block text-base font-semibold text-ink">{station.role}</span>
                      <span className="block text-base text-ink/70">{station.company}</span>
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section id={ui.skills.id} className="scroll-mt-24 pb-20 sm:pb-28">
        <div className="site-container">
          <h2 className="text-[clamp(1.75rem,4vw,2.75rem)] font-semibold leading-tight tracking-[-0.03em] text-ink">{content.skills.title}</h2>
          <div className="mt-8 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {content.skills.groups.map((group) => (
              <div key={group.title} className="border-t border-line pt-5">
                <h3 className="text-lg font-semibold text-ink">{group.title}</h3>
                <ul className="mt-3 space-y-1.5 text-base text-ink/75">
                  {group.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id={ui.projects.id} className="scroll-mt-24 pb-20 sm:pb-28">
        <div className="site-container">
          <h2 className="text-[clamp(1.75rem,4vw,2.75rem)] font-semibold leading-tight tracking-[-0.03em] text-ink">{content.projects.title}</h2>
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {content.projects.items.map((project) => (
              <article key={project.title} className="rounded-[1.7rem] border border-line bg-mist p-6 sm:p-8">
                <h3 className="text-xl font-semibold tracking-[-0.02em] text-ink">{project.title}</h3>
                <p className="mt-3 text-base leading-relaxed text-ink/75">{project.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id={ui.education.id} className="scroll-mt-24 pb-20 sm:pb-28">
        <div className="site-container">
          <h2 className="text-[clamp(1.75rem,4vw,2.75rem)] font-semibold leading-tight tracking-[-0.03em] text-ink">{content.education.title}</h2>
          <ul className="mt-8 border-t border-line">
            {content.education.items.map((item) => (
              <li key={`${item.degree}-${item.period}`} className="grid gap-1 border-b border-line py-5 sm:grid-cols-[10rem_minmax(0,1fr)] sm:gap-6">
                <span className="text-base tabular-nums text-ink/70">{item.period}</span>
                <span>
                  <span className="block text-lg font-semibold text-ink">{item.degree}</span>
                  <span className="block text-base text-ink/85">{item.school}</span>
                  <span className="mt-1 block text-base text-ink/70">{item.detail}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id={ui.contact.id} className="scroll-mt-24 pb-20 sm:pb-28">
        <div className="site-container">
          <SectionIntro eyebrow={content.contact.eyebrow} title={content.contact.title} emphasis={content.contact.emphasis} />
          <div className="mt-12 grid gap-12 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16">
            <div>
              <h3 className="text-lg font-semibold text-ink">{ui.directTitle}</h3>
              <p className="mt-2 text-base leading-relaxed text-ink/70">{content.contact.directText}</p>
              <dl className="mt-6 grid gap-4">
                {directContacts.map((item) => (
                  <div key={item.label}>
                    <dt className="text-sm text-ink/70">{item.label}</dt>
                    <dd>
                      <a
                        href={item.href}
                        className="inline-block break-all py-1 text-base font-medium text-ink underline decoration-ink/30 underline-offset-4 transition-colors hover:decoration-ink"
                      >
                        {item.value}
                      </a>
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
            {showForm ? (
              <div>
                <h3 className="text-lg font-semibold text-ink">{ui.formTitle}</h3>
                <div className="mt-6">
                  <ContactMessageForm
                    action={action}
                    initialState={initialState}
                    fallbackEmail={contactEmail}
                    copy={contactFormCopy[locale]}
                  />
                </div>
              </div>
            ) : null}
          </div>
        </div>
      </section>

      <BookingForm
        action={bookingAction}
        initialState={{ status: "idle", values: EMPTY_BOOKING_VALUES }}
        slots={slots}
        copy={bookingCopy[locale]}
      />

      <footer className="band-dark">
        <div className="site-container flex flex-col gap-4 border-t border-white/10 py-8 text-sm text-white/65 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 {siteMeta.fullName}</p>
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            <li>
              <Link href="/" hrefLang="en" className="inline-block py-1 transition hover:text-white">
                {ui.fullPortfolio}
              </Link>
            </li>
            <li>
              <Link href="/privacy" hrefLang="en" className="inline-block py-1 transition hover:text-white">
                {ui.privacy}
              </Link>
            </li>
          </ul>
        </div>
      </footer>
    </main>
  );
}
