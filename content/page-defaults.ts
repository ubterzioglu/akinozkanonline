import {
  aboutIntroParagraph,
  aboutParagraphs,
  achievementMetrics,
  certificates,
  educationItems,
  experienceItems,
  heroValueProposition,
  lifeOrigins,
  patentText,
  projectsIntroParagraph,
  selectedProjects,
  skillNotes,
  skillsIntroParagraph,
  stackGroups
} from "@/content/profile";
import { heroKeywords, manifestoText, siteMeta } from "@/content/site";
import { turkishPageContent } from "@/content/turkish";
import type { PageContentMap } from "@/types/page-content";

export const pageContentDefaults: PageContentMap = {
  en: {
    seo: {
      title: "Akın Özkan, Strategy Execution Manager",
      description:
        "Strategy execution and transformation manager in Istanbul with 14+ years in automotive and IT: OKR frameworks, governance and organizational transformation."
    },
    hero: {
      eyebrow: `${siteMeta.role} · Istanbul`,
      valueProposition: heroValueProposition,
      keywords: [...heroKeywords],
      metrics: achievementMetrics
    },
    about: {
      eyebrow: "About me",
      title: "An engineer who",
      emphasis: "moved into strategy",
      intro: aboutIntroParagraph,
      sections: aboutParagraphs
    },
    cv: { eyebrow: "CV", title: "The full story", emphasis: "on paper" },
    techStack: {
      eyebrow: "Skills",
      title: "What I bring",
      emphasis: "to a team",
      intro: skillsIntroParagraph,
      groups: stackGroups.map((group) => ({ title: group.title, items: group.items.map((item) => item.name) })),
      skillNotes
    },
    experience: {
      eyebrow: "Experience",
      title: "From the drawing board",
      emphasis: "to corporate strategy",
      intro:
        "I began as a project engineer for bus interiors in 2011. Since then I have led engineering teams, modernized global processes and shaped how an IT organization plans and delivers.",
      stats: [
        { value: "14+", label: "Years of experience" },
        { value: "6", label: "Roles in Mercedes-Benz companies" },
        { value: "30", label: "Engineers led at peak" }
      ],
      origins: lifeOrigins,
      items: experienceItems,
      closingTitle: "Engineering, IT and management",
      closingText:
        "I have worked on all three sides: designing parts, modernizing the global processes behind them, and supporting the people who decide where the organization goes next.",
      closingPoints: ["Strategy", "Transformation", "People"]
    },
    manifesto: { ...manifestoText },
    projects: {
      eyebrow: "Projects",
      title: "Initiatives with",
      emphasis: "measurable results",
      intro: projectsIntroParagraph,
      caseStudies: selectedProjects
    },
    education: {
      eyebrow: "Education",
      title: "An engineering",
      emphasis: "foundation",
      items: educationItems,
      certificatesTitle: "Certifications",
      certificates,
      patentTitle: "Patent",
      patent: patentText
    },
    contact: {
      eyebrow: "Contact",
      title: "Let's",
      emphasis: "get in touch",
      directText: "Reach me on LinkedIn or by email."
    },
    closing: { title: "Shall we", emphasis: "talk?" }
  },
  tr: turkishPageContent,
  shared: { cvFiles: { englishUrl: "", turkishUrl: "" } }
};
