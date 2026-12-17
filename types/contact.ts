export type SiteLocale = "en" | "tr";

export type ContactErrorCode =
  | "name"
  | "email"
  | "messageShort"
  | "messageLong"
  | "preferredTimesLong"
  | "expired"
  | "rateLimited"
  | "sendFailed";

export interface ContactFormCopy {
  name: string;
  email: string;
  message: string;
  preferredTimes: string;
  optional: string;
  preferredTimesPlaceholder: string;
  preferredTimesHint: string;
  submit: string;
  submitting: string;
  success: string;
  errors: Record<ContactErrorCode, string>;
}

export interface ContactMessageValues {
  fullName: string;
  email: string;
  message: string;
  preferredTimes: string;
}

export interface ContactMessageInput extends ContactMessageValues {
  submissionId: string;
}

export interface ContactFormState {
  status: "idle" | "success" | "error";
  message?: string;
  submissionId: string;
  values: ContactMessageValues;
}

export const EMPTY_CONTACT_VALUES: ContactMessageValues = {
  fullName: "",
  email: "",
  message: "",
  preferredTimes: ""
};
