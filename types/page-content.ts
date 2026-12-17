import type {
  AboutSection,
  AchievementMetric,
  CaseStudy,
  EducationItem,
  ExperienceItem,
  LifeOrigin,
  SkillNote
} from "@/types/site";

export interface SeoContent {
  title: string;
  description: string;
}

export interface HeroContent {
  eyebrow: string;
  valueProposition: string;
  keywords: string[];
  metrics: AchievementMetric[];
}

export interface SectionHeading {
  eyebrow: string;
  title: string;
  emphasis: string;
}

export interface ExperienceContent extends SectionHeading {
  intro: string;
  stats: AchievementMetric[];
  origins: LifeOrigin[];
  items: ExperienceItem[];
  closingTitle: string;
  closingText: string;
  closingPoints: string[];
}

export interface HomePageContent {
  seo: SeoContent;
  hero: HeroContent;
  about: SectionHeading & { intro: string; sections: AboutSection[] };
  cv: SectionHeading;
  techStack: SectionHeading & {
    intro: string;
    groups: { title: string; items: string[] }[];
    skillNotes: SkillNote[];
  };
  experience: ExperienceContent;
  manifesto: { lead: string; body: string; emphasis: string };
  projects: SectionHeading & { intro: string; caseStudies: CaseStudy[] };
  education: SectionHeading & {
    items: EducationItem[];
    certificatesTitle: string;
    certificates: string[];
    patentTitle: string;
    patent: string;
  };
  contact: SectionHeading & { directText: string };
  closing: { title: string; emphasis: string };
}

export interface LandingPageContent {
  seo: SeoContent;
  hero: HeroContent;
  profile: SectionHeading & {
    paragraphs: string[];
    stationsTitle: string;
    stations: { period: string; role: string; company: string }[];
  };
  skills: { title: string; groups: { title: string; items: string[] }[] };
  projects: { title: string; items: { title: string; text: string }[] };
  education: { title: string; items: EducationItem[] };
  contact: SectionHeading & { directText: string };
}

export interface SharedContent {
  cvFiles: { englishUrl: string; turkishUrl: string };
}

export interface PageContentMap {
  en: HomePageContent;
  tr: LandingPageContent;
  shared: SharedContent;
}

export type PageKey = keyof PageContentMap;

export type ContentNode = string | ContentNode[] | { [key: string]: ContentNode };

export interface PageEditorState {
  status: "idle" | "success" | "error";
  message?: string;
}
