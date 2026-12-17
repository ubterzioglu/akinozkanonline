import "server-only";

import { revalidatePath } from "next/cache";

import { bookingCopy, type BookingLocale } from "@/content/booking-copy";
import { createAppointment } from "@/lib/appointments";
import { sendNewBookingNotification } from "@/lib/email";
import { readFormString } from "@/lib/form-data";
import { EMPTY_BOOKING_VALUES, type BookingFormState } from "@/types/appointment";

const PATHS_SHOWING_SLOTS = ["/", "/tr", "/admin", "/admin/slots", "/admin/appointments"] as const;

/** Shared by the English and Turkish pages so both book the same slots the same way. */
export async function handleBookingRequest(formData: FormData, locale: BookingLocale): Promise<BookingFormState> {
  const copy = bookingCopy[locale];
  const values = {
    slotId: readFormString(formData, "slotId"),
    fullName: readFormString(formData, "fullName"),
    email: readFormString(formData, "email"),
    company: readFormString(formData, "company"),
    notes: readFormString(formData, "notes")
  };
  const result = await createAppointment(values);

  if (!result.ok || !result.data) {
    const reason = result.errorMessage ?? "";
    const message = locale === "en" ? reason || copy.genericError : copy.errors[reason] ?? copy.genericError;
    return { status: "error", message, values };
  }

  await sendNewBookingNotification(result.data);
  for (const path of PATHS_SHOWING_SLOTS) {
    revalidatePath(path);
  }

  return { status: "success", message: copy.success, values: EMPTY_BOOKING_VALUES };
}
