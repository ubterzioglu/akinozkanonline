import { siteMeta } from "@/content/site";
import type { SiteLocale } from "@/types/contact";
import type { CvLink, HeroUi } from "@/types/site";

export type LandingLocale = Exclude<SiteLocale, "en">;

interface AnchorLink {
  id: string;
  label: string;
}

export interface LandingUi {
  hero: HeroUi;
  profile: AnchorLink;
  skills: AnchorLink;
  projects: AnchorLink;
  education: AnchorLink;
  contact: AnchorLink;
  cvLabels: readonly Pick<CvLink, "languageCode" | "label" | "shortLabel">[];
  homeLabel: string;
  navigationLabel: string;
  languageLabel: string;
  directTitle: string;
  formTitle: string;
  contactLabels: Readonly<Record<string, string>>;
  fullPortfolio: string;
  privacy: string;
}

const turkishContactLabels = { LinkedIn: "LinkedIn", Email: "E-posta" };

export const landingUi: Record<LandingLocale, LandingUi> = {
  tr: {
    hero: {
      locale: "tr-TR",
      contactAction: { label: "İletişim", href: "#iletisim" },
      newTabHint: "yeni sekmede açılır",
      contactLabels: turkishContactLabels,
      imageAlt: `${siteMeta.fullName} portresi`
    },
    profile: { id: "hakkimda", label: "Hakkımda" },
    skills: { id: "beceriler", label: "Beceriler" },
    projects: { id: "projeler", label: "Projeler" },
    education: { id: "egitim", label: "Eğitim" },
    contact: { id: "iletisim", label: "İletişim" },
    cvLabels: [
      { languageCode: "TR", label: "Türkçe özgeçmiş", shortLabel: "CV (TR)" },
      { languageCode: "EN", label: "İngilizce özgeçmiş", shortLabel: "CV (EN)" }
    ],
    homeLabel: `${siteMeta.fullName}, sayfa başı`,
    navigationLabel: "Ana menü",
    languageLabel: "Dil",
    directTitle: "Doğrudan ulaşın",
    formTitle: "Mesaj gönderin",
    contactLabels: turkishContactLabels,
    fullPortfolio: "Ayrıntılı portfolyo (İngilizce)",
    privacy: "Gizlilik politikası (İngilizce)"
  }
};
