import type { Metadata } from "next";

import { LandingPage } from "@/components/landing-page";
import { localePaths } from "@/content/locales";
import { getAvailableAppointmentSlots } from "@/lib/appointments";
import { handleBookingRequest } from "@/lib/booking";
import { handleContactForm } from "@/lib/contact-messages";
import { isEmailConfigured } from "@/lib/email";
import { getPageContent } from "@/lib/page-content";
import { buildMetadata } from "@/lib/seo";
import type { BookingFormState } from "@/types/appointment";
import type { ContactFormState } from "@/types/contact";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const { content } = await getPageContent("tr");

  return buildMetadata({ ...content.seo, canonical: localePaths.tr, locale: "tr", hasTranslations: true });
}

export default async function TurkishPage() {
  const [page, shared, slotsResult] = await Promise.all([
    getPageContent("tr"),
    getPageContent("shared"),
    getAvailableAppointmentSlots()
  ]);

  async function submitContactMessageAction(
    state: ContactFormState,
    formData: FormData
  ): Promise<ContactFormState> {
    "use server";

    return handleContactForm(state, formData, "tr");
  }

  async function submitBookingRequest(_state: BookingFormState, formData: FormData): Promise<BookingFormState> {
    "use server";

    return handleBookingRequest(formData, "tr");
  }

  return (
    <LandingPage
      locale="tr"
      content={page.content}
      shared={shared.content}
      showForm={isEmailConfigured()}
      action={submitContactMessageAction}
      slots={slotsResult.slots}
      bookingAction={submitBookingRequest}
    />
  );
}
