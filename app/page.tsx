import { randomUUID } from "node:crypto";

import type { Metadata } from "next";
import { revalidatePath } from "next/cache";

import { readFormString } from "@/lib/form-data";
import { AboutStage } from "@/components/about-stage";
import { BookingForm } from "@/components/appointment/booking-form";
import { ContactMessageForm } from "@/components/contact-message-form";
import { ContactSection } from "@/components/contact-section";
import { CvLinksSection } from "@/components/cv-links-section";
import { ClosingCtaBand, ManifestoBand } from "@/components/dark-bands";
import { DotGrid } from "@/components/dot-grid";
import { EducationSection } from "@/components/education-section";
import { ExperienceSection } from "@/components/experience-section";
import { HeroSection } from "@/components/hero-section";
import { JsonLd } from "@/components/json-ld";
import { SiteFooter } from "@/components/site-footer";
import { SectionIntro } from "@/components/section-intro";
import { SiteHeader } from "@/components/site-header";
import { TechStack } from "@/components/tech-stack";

import { buildMetadata, SITE_LAST_UPDATED, SITE_PUBLISHED_AT } from "@/lib/seo";
import { buildBreadcrumbSchema, buildSpeakableSchema } from "@/lib/structured-data";
import { contactEmail, contactItems } from "@/content/profile";
import { contactFormCopy } from "@/content/contact-form";
import { heroActions, siteMeta } from "@/content/site";
import { readAppointmentFeedbackTone, type SearchParamsRecord } from "@/lib/appointment-url";
import { readSearchParam } from "@/lib/search-params";
import { createAppointment, getAvailableAppointmentSlots } from "@/lib/appointments";
import { handleContactForm } from "@/lib/contact-messages";
import { isEmailConfigured, sendNewBookingNotification } from "@/lib/email";
import { getPageContent } from "@/lib/page-content";
import { EMPTY_BOOKING_VALUES, type BookingFormState } from "@/types/appointment";
import { EMPTY_CONTACT_VALUES, type ContactFormState } from "@/types/contact";
import type { HeroUi } from "@/types/site";

export async function generateMetadata(): Promise<Metadata> {
  const { content } = await getPageContent("en");

  return buildMetadata({
    ...content.seo,
    canonical: "/",
    hasTranslations: true
  });
}

const heroUi: HeroUi = {
  locale: "en-US",
  contactAction: heroActions[0],
  newTabHint: "opens in a new tab",
  imageAlt: `Portrait of ${siteMeta.fullName}`
};

function formatLongDate(isoDate: string): string {
  return new Date(`${isoDate}T00:00:00Z`).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC"
  });
}

interface HomePageProps {
  searchParams?: Promise<SearchParamsRecord>;
}

export default async function HomePage({ searchParams }: HomePageProps) {
  const params = searchParams ? await searchParams : {};
  const feedbackTone = readAppointmentFeedbackTone(params.status);
  const feedbackMessage = readSearchParam(params.message);
  const selectedSlotId = readSearchParam(params.slot);
  const [slotsResult, pageResult, sharedResult] = await Promise.all([
    getAvailableAppointmentSlots(),
    getPageContent("en"),
    getPageContent("shared")
  ]);

  const { content } = pageResult;
  const { cvFiles } = sharedResult.content;
  const cvLinks = [
    { label: "English CV", shortLabel: "CV (EN)", href: cvFiles.englishUrl, languageCode: "EN" },
    { label: "Turkish CV", shortLabel: "CV (TR)", href: cvFiles.turkishUrl, languageCode: "TR" }
  ] as const;
  const availableCvLinks = cvLinks.filter((link) => link.href.length > 0);

  async function submitBookingRequest(
    _state: BookingFormState,
    formData: FormData
  ): Promise<BookingFormState> {
    "use server";

    const values = {
      slotId: readFormString(formData, "slotId"),
      fullName: readFormString(formData, "fullName"),
      email: readFormString(formData, "email"),
      company: readFormString(formData, "company"),
      notes: readFormString(formData, "notes")
    };
    const result = await createAppointment(values);

    if (!result.ok || !result.data) {
      return {
        status: "error",
        message: result.errorMessage ?? "Unable to send the appointment request. Please try again.",
        values
      };
    }

    await sendNewBookingNotification(result.data);

    revalidatePath("/");
    revalidatePath("/admin");
    revalidatePath("/admin/slots");
    revalidatePath("/admin/appointments");

    return {
      status: "success",
      message: "Appointment request received. I will review it and confirm by email.",
      values: EMPTY_BOOKING_VALUES
    };
  }

  async function submitContactMessageAction(
    state: ContactFormState,
    formData: FormData
  ): Promise<ContactFormState> {
    "use server";

    return handleContactForm(state, formData, "en");
  }

  const hasSlots = slotsResult.slots.length > 0;
  const bookingInitialState: BookingFormState = {
    status: feedbackTone === "success" || feedbackTone === "error" ? feedbackTone : "idle",
    message: feedbackMessage || undefined,
    values: { ...EMPTY_BOOKING_VALUES, slotId: selectedSlotId ?? "" }
  };
  const contactInitialState: ContactFormState = {
    status: "idle",
    submissionId: randomUUID(),
    values: EMPTY_CONTACT_VALUES
  };

  return (
    <main id="main-content" className="page-shell theme-dark">
      <DotGrid />
      <JsonLd
        id="json-ld-homepage"
        schema={[
          buildBreadcrumbSchema([{ name: "Home", href: "/" }]),
          buildSpeakableSchema()
        ]}
      />
      <SiteHeader />
      <HeroSection content={content.hero} ui={heroUi} cvLinks={availableCvLinks} />

      <AboutStage content={content.about} />

      {availableCvLinks.length > 0 ? <CvLinksSection heading={content.cv} links={availableCvLinks} /> : null}

      <ExperienceSection content={content.experience} />

      <section id="skills" className="scroll-mt-24 py-20 sm:py-28">
        <TechStack content={content.techStack} />
      </section>

      <ManifestoBand content={content.manifesto} />

      <section id="projects" className="scroll-mt-24 py-20 sm:py-28">
        <div className="site-container">
          <div>
            <SectionIntro eyebrow={content.projects.eyebrow} title={content.projects.title} emphasis={content.projects.emphasis} intro={content.projects.intro} />
            <div className="mt-14 border-t border-line">
              {content.projects.caseStudies.map((project) => (
                <article
                  key={project.title}
                  className="grid gap-6 border-b border-line py-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,2fr)] lg:gap-16"
                >
                  <div>
                    <p className="text-sm font-medium text-ink/60">{project.client}</p>
                    <h3 className="mt-2 text-[clamp(1.6rem,3.5vw,2.25rem)] font-semibold leading-tight tracking-[-0.03em] text-ink">
                      {project.title}
                    </h3>
                  </div>
                  <dl className="grid gap-5 sm:grid-cols-[8rem_minmax(0,1fr)] sm:gap-x-8">
                    <dt className="text-sm font-semibold text-ink">Problem</dt>
                    <dd className="-mt-3 text-base leading-relaxed text-ink/70 sm:mt-0">{project.problem}</dd>
                    <dt className="text-sm font-semibold text-ink">My part</dt>
                    <dd className="-mt-3 text-base leading-relaxed text-ink/70 sm:mt-0">{project.contribution}</dd>
                    <dt className="text-sm font-semibold text-ink">Result</dt>
                    <dd className="-mt-3 text-base leading-relaxed text-ink sm:mt-0">{project.result}</dd>
                  </dl>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <EducationSection content={content.education} />

      <ContactSection
        content={content.contact}
        contactItems={contactItems}
        formAnchorId={hasSlots ? undefined : "book-appointment"}
      >
        {isEmailConfigured() ? (
          <ContactMessageForm
            action={submitContactMessageAction}
            initialState={contactInitialState}
            fallbackEmail={contactEmail}
            copy={contactFormCopy.en}
          />
        ) : null}
      </ContactSection>

      <BookingForm
        action={submitBookingRequest}
        initialState={bookingInitialState}
        slots={slotsResult.slots}
      />

      <ClosingCtaBand content={content.closing} hasSlots={hasSlots} />

      <div className="band-dark">
        <div className="site-container pb-6">
          <p className="text-sm text-white/60">
            Published <time dateTime={SITE_PUBLISHED_AT}>{formatLongDate(SITE_PUBLISHED_AT)}</time> · Last updated <time dateTime={SITE_LAST_UPDATED}>{formatLongDate(SITE_LAST_UPDATED)}</time>
          </p>
        </div>
      </div>
      <SiteFooter />
    </main>
  );
}




