import type { SiteLocale } from "@/types/contact";

export const siteLocales = ["en", "tr"] as const satisfies readonly SiteLocale[];

export const localePaths = {
  en: "/",
  tr: "/tr"
} as const satisfies Record<SiteLocale, string>;

export const localeNames: Record<SiteLocale, string> = {
  en: "English",
  tr: "Türkçe"
};

export const scrollToTopLabels: Record<SiteLocale, string> = {
  en: "Scroll to top",
  tr: "Başa dön"
};

export function localeFromPath(pathname: string): SiteLocale {
  return siteLocales.find((locale) => locale !== "en" && localePaths[locale] === pathname) ?? "en";
}
