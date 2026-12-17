export type FeaturedCategory =
  | "tools"
  | "articles"
  | "bookmarks"
  | "apps"
  | "private-projects";

export interface FeaturedItem {
  id: string;
  slug: string;
  category: FeaturedCategory;
  title: string;
  summary: string;
  imageUrl?: string | null;
  href: string | null;
  badge: string | null;
  sortOrder: number;
  isPublished: boolean;
  createdAt: string;
}

export interface MarqueeItem {
  id: string;
  label: string;
  sortOrder: number;
  isPublished: boolean;
  createdAt: string;
}

export interface NewsUpdateItem {
  id: string;
  title: string;
  summary: string;
  imageUrl: string | null;
  detailHref: string | null;
  sortOrder: number;
  isPublished: boolean;
  createdAt: string;
}

export interface BlogPostItem {
  id: string;
  slug: string;
  title: string;
  summary: string;
  content: string;
  coverImageUrl: string | null;
  isPublished: boolean;
  publishedAt: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface CtaLink {
  label: string;
  href: string;
  variant?: "primary" | "secondary" | "ghost";
}

export interface CvLink {
  label: string;
  shortLabel: string;
  href: string;
  note: string;
  languageCode: "EN" | "TR";
}

export interface AchievementMetric {
  value: string;
  label: string;
}

export interface HeroUi {
  locale: "en-US" | "tr-TR";
  contactAction: { label: string; href: string };
  newTabHint: string;
  contactLabels?: Readonly<Record<string, string>>;
  imageAlt: string;
}

export interface StackItem {
  name: string;
  logo?: string;
}

export interface StackGroup {
  title: string;
  items: StackItem[];
}

export interface SkillNote {
  skill: string;
  sentence: string;
}

export interface LifeOrigin {
  figure: string;
  title: string;
  subtitle: string;
  period: string;
  highlights: string[];
  stage: string;
}

export interface ExperienceItem {
  company: string;
  role: string;
  period: string;
  location: string;
  summary: string;
  highlights: string[];
  keywords: string[];
  stage: string;
}

export interface CaseStudy {
  title: string;
  client: string;
  problem: string;
  contribution: string;
  result: string;
}

export interface ContactItem {
  label: string;
  value: string;
  href: string;
}

export interface AboutSection {
  title: string;
  items: string[];
}

export interface EducationItem {
  degree: string;
  school: string;
  period: string;
  detail: string;
}
