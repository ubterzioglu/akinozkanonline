import type { ContactFormCopy, SiteLocale } from "@/types/contact";

export const contactFormCopy: Record<SiteLocale, ContactFormCopy> = {
  en: {
    name: "Name",
    email: "Email",
    message: "Message",
    preferredTimes: "Times that work for you",
    optional: "(optional)",
    preferredTimesPlaceholder: "e.g. Tue or Thu afternoon, CET",
    preferredTimesHint: "This is not a booking. I will reply by email to agree on a time.",
    submit: "Send message",
    submitting: "Sending...",
    success: "Thanks, your message is on its way. I will get back to you by email.",
    errors: {
      name: "Please enter your name.",
      email: "Please enter a valid email address.",
      messageShort: "Please write a message of at least 10 characters.",
      messageLong: "Please keep the message under 4000 characters.",
      preferredTimesLong: "Please keep the times under 300 characters.",
      expired: "The form expired. Please reload the page and try again.",
      rateLimited: "Too many messages in a short time. Please try again in a few minutes.",
      sendFailed: "Your message could not be sent right now. Please try again, or reach me by email."
    }
  },
  tr: {
    name: "Ad soyad",
    email: "E-posta",
    message: "Mesaj",
    preferredTimes: "Size uygun zamanlar",
    optional: "(isteğe bağlı)",
    preferredTimesPlaceholder: "ör. salı veya perşembe öğleden sonra",
    preferredTimesHint: "Bu bir randevu kaydı değildir. Uygun zamanı belirlemek için size e-postayla dönerim.",
    submit: "Mesajı gönder",
    submitting: "Gönderiliyor...",
    success: "Teşekkürler, mesajınız yola çıktı. Size e-postayla döneceğim.",
    errors: {
      name: "Lütfen adınızı yazın.",
      email: "Lütfen geçerli bir e-posta adresi yazın.",
      messageShort: "Lütfen en az 10 karakterlik bir mesaj yazın.",
      messageLong: "Lütfen mesajı en fazla 4000 karakter olacak şekilde kısaltın.",
      preferredTimesLong: "Lütfen zaman bilgisini en fazla 300 karakter olacak şekilde kısaltın.",
      expired: "Formun süresi doldu. Lütfen sayfayı yenileyip tekrar deneyin.",
      rateLimited: "Kısa sürede çok fazla mesaj gönderildi. Lütfen birkaç dakika sonra tekrar deneyin.",
      sendFailed: "Mesajınız şu anda gönderilemedi. Lütfen tekrar deneyin veya bana doğrudan e-posta yazın."
    }
  }
};
