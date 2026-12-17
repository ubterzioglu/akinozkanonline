import "server-only";

import { randomUUID } from "node:crypto";

import { contactFormCopy } from "@/content/contact-form";
import { sendContactMessageEmail } from "@/lib/email";
import { readFormString } from "@/lib/form-data";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";
import {
  EMPTY_CONTACT_VALUES,
  type ContactErrorCode,
  type ContactFormState,
  type ContactMessageInput,
  type ContactMessageValues,
  type SiteLocale
} from "@/types/contact";

export interface ContactMessageResult {
  ok: boolean;
  errorMessage?: string;
}

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const submissionIdPattern = /^[0-9a-f-]{36}$/i;
const MAX_NAME_LENGTH = 120;
const MAX_EMAIL_LENGTH = 200;
const MIN_MESSAGE_LENGTH = 10;
const MAX_MESSAGE_LENGTH = 4000;
const MAX_PREFERRED_TIMES_LENGTH = 300;

export function normalizeContactValues(values: ContactMessageValues): ContactMessageValues {
  return {
    fullName: values.fullName.replace(/\s+/g, " ").trim(),
    email: values.email.trim().toLowerCase(),
    message: values.message.trim(),
    preferredTimes: values.preferredTimes.replace(/\s+/g, " ").trim()
  };
}

function validateContactValues(values: ContactMessageValues): ContactErrorCode | null {
  if (values.fullName.length < 2 || values.fullName.length > MAX_NAME_LENGTH) {
    return "name";
  }
  if (!emailPattern.test(values.email) || values.email.length > MAX_EMAIL_LENGTH) {
    return "email";
  }
  if (values.message.length < MIN_MESSAGE_LENGTH) {
    return "messageShort";
  }
  if (values.message.length > MAX_MESSAGE_LENGTH) {
    return "messageLong";
  }
  if (values.preferredTimes.length > MAX_PREFERRED_TIMES_LENGTH) {
    return "preferredTimesLong";
  }
  return null;
}

async function submitContactMessage(
  input: ContactMessageInput,
  honeypot: string,
  locale: SiteLocale = "en"
): Promise<ContactMessageResult> {
  if (honeypot.trim().length > 0) {
    return { ok: true };
  }

  const { errors } = contactFormCopy[locale];
  const values = normalizeContactValues(input);
  const invalid = validateContactValues(values);

  if (invalid) {
    return { ok: false, errorMessage: errors[invalid] };
  }

  if (!submissionIdPattern.test(input.submissionId)) {
    return { ok: false, errorMessage: errors.expired };
  }

  const ip = await getClientIp();

  if (!checkRateLimit(`contact-message:${ip}`)) {
    return { ok: false, errorMessage: errors.rateLimited };
  }

  const delivery = await sendContactMessageEmail({ ...values, submissionId: input.submissionId });

  if (delivery.state !== "sent") {
    return { ok: false, errorMessage: errors.sendFailed };
  }

  return { ok: true };
}

export async function handleContactForm(
  state: ContactFormState,
  formData: FormData,
  locale: SiteLocale
): Promise<ContactFormState> {
  const values = {
    fullName: readFormString(formData, "fullName"),
    email: readFormString(formData, "email"),
    message: readFormString(formData, "message"),
    preferredTimes: readFormString(formData, "preferredTimes")
  };
  const result = await submitContactMessage(
    { ...values, submissionId: readFormString(formData, "submissionId") },
    readFormString(formData, "website"),
    locale
  );

  if (!result.ok) {
    return { status: "error", message: result.errorMessage, submissionId: state.submissionId, values };
  }

  return {
    status: "success",
    message: contactFormCopy[locale].success,
    submissionId: randomUUID(),
    values: EMPTY_CONTACT_VALUES
  };
}
