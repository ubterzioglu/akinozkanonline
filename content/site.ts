import type { CtaLink } from "@/types/site";

export const siteMeta = {
  name: "Akın Özkan",
  initials: "AÖ",
  fullName: "Akın Özkan",
  role: "Strategy Execution and Transformation Manager",
  location: "Istanbul, Turkey"
} as const;

export const heroKeywords = ["Strategy Execution", "OKR", "Governance", "Transformation"] as const;

export const heroActions: CtaLink[] = [{ label: "Contact", href: "#contact", variant: "primary" }];

export const primaryNavItems = [
  { href: "/#about-me", label: "About" },
  { href: "/#experience", label: "Experience" },
  { href: "/#skills", label: "Skills" },
  { href: "/#projects", label: "Projects" },
  { href: "/#education", label: "Education" }
] as const;

export const footerColumns = [
  {
    title: "Explore",
    links: [
      { href: "/#about-me", label: "About" },
      { href: "/#experience", label: "Experience" },
      { href: "/#skills", label: "Skills" }
    ]
  },
  {
    title: "Background",
    links: [
      { href: "/#projects", label: "Projects" },
      { href: "/#education", label: "Education" },
      { href: "/faq", label: "FAQ" }
    ]
  },
  {
    title: "More",
    links: [
      { href: "/#contact", label: "Contact" },
      { href: "/tr", label: "Türkçe" },
      { href: "/privacy", label: "Privacy Policy" }
    ]
  }
] as const;

export const manifestoText = {
  lead: "Turning strategy",
  body: "into",
  emphasis: "measurable impact."
} as const;
