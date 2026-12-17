export type BookingLocale = "en" | "tr";

export interface BookingCopy {
  dateLocale: string;
  heading: string;
  intro: string;
  chooseSlot: string;
  noSlots: string;
  flexibleLocation: string;
  rangeJoiner: string;
  nameLabel: string;
  emailLabel: string;
  companyLabel: string;
  notesLabel: string;
  optional: string;
  submit: string;
  sending: string;
  success: string;
  genericError: string;
  /** Turkish texts for the English validation messages that lib/appointments.ts returns. */
  errors: Readonly<Record<string, string>>;
}

export const bookingCopy: Record<BookingLocale, BookingCopy> = {
  en: {
    dateLocale: "en-GB",
    heading: "Book a call",
    intro: "Pick a slot and add a short note about your topic. I confirm every request by email.",
    chooseSlot: "Choose a slot",
    noSlots: "No open appointment slots are available right now.",
    flexibleLocation: "Remote / flexible location",
    rangeJoiner: "to",
    nameLabel: "Full name",
    emailLabel: "Email",
    companyLabel: "Company or context",
    notesLabel: "What would you like to cover?",
    optional: "(optional)",
    submit: "Send appointment request",
    sending: "Sending...",
    success: "Appointment request received. I will review it and confirm by email.",
    genericError: "Unable to send the appointment request. Please try again.",
    errors: {}
  },
  tr: {
    dateLocale: "tr-TR",
    heading: "Görüşme ayarlayın",
    intro: "Uygun bir saat seçin ve konunuzu kısaca yazın. Her talebe e-postayla dönüş yapıyorum.",
    chooseSlot: "Bir saat seçin",
    noSlots: "Şu an açık randevu saati yok.",
    flexibleLocation: "Çevrim içi / yer esnek",
    rangeJoiner: "–",
    nameLabel: "Ad soyad",
    emailLabel: "E-posta",
    companyLabel: "Şirket ya da bağlam",
    notesLabel: "Neyi konuşmak istersiniz?",
    optional: "(isteğe bağlı)",
    submit: "Randevu talebini gönder",
    sending: "Gönderiliyor...",
    success: "Randevu talebiniz alındı. İnceleyip e-postayla dönüş yapacağım.",
    genericError: "Randevu talebi gönderilemedi. Lütfen tekrar deneyin.",
    errors: {
      "Please choose an appointment slot.": "Lütfen bir randevu saati seçin.",
      "Please provide your full name.": "Lütfen adınızı ve soyadınızı yazın.",
      "Please provide a valid email address.": "Lütfen geçerli bir e-posta adresi yazın.",
      "That slot is no longer available. Please choose another one.": "Bu saat artık müsait değil. Lütfen başka bir saat seçin."
    }
  }
};
