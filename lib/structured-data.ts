import { contactEmail, heroSummary, linkedInUrl } from "@/content/profile";
import { siteMeta } from "@/content/site";
import { BASE_URL, SITE_LAST_UPDATED, SITE_NAME, SITE_PUBLISHED_AT } from "@/lib/seo";

export function buildPersonSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": `${BASE_URL}/#person`,
    name: SITE_NAME,
    url: BASE_URL,
    image: `${BASE_URL}/akin-ozkan.jpg`,
    jobTitle: siteMeta.role,
    description: heroSummary,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Istanbul",
      addressCountry: "TR"
    },
    alumniOf: [
      { "@type": "CollegeOrUniversity", name: "Istanbul Technical University" },
      { "@type": "CollegeOrUniversity", name: "Hochschule Bremen" }
    ],
    knowsLanguage: ["tr", "en", "de"],
    knowsAbout: [
      "Strategy Execution",
      "Lean Agile",
      "Project to Product Transformation",
      "OKR",
      "Strategic Governance",
      "Mechanical Engineering"
    ],
    sameAs: [linkedInUrl],
    email: contactEmail
  };
}

export function buildWebSiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${BASE_URL}/#website`,
    url: BASE_URL,
    name: SITE_NAME,
    description: heroSummary,
    inLanguage: ["en", "tr"],
    datePublished: SITE_PUBLISHED_AT,
    dateModified: SITE_LAST_UPDATED,
    author: { "@id": `${BASE_URL}/#person` }
  };
}

export function buildProfilePageSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    "@id": `${BASE_URL}/#profilepage`,
    url: BASE_URL,
    name: `${SITE_NAME}, portfolio`,
    description: heroSummary,
    datePublished: SITE_PUBLISHED_AT,
    dateModified: SITE_LAST_UPDATED,
    mainEntity: { "@id": `${BASE_URL}/#person` }
  };
}

interface WebPageInput {
  path: string;
  name: string;
  description: string;
  inLanguage: string;
}

export function buildWebPageSchema(input: WebPageInput) {
  const url = `${BASE_URL}${input.path}`;

  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${url}#webpage`,
    url,
    name: input.name,
    description: input.description,
    inLanguage: input.inLanguage,
    isPartOf: {
      "@id": `${BASE_URL}/#website`
    },
    about: {
      "@id": `${BASE_URL}/#person`
    }
  };
}

interface BlogPostingInput {
  title: string;
  description: string;
  slug: string;
  publishedAt: string | null;
  updatedAt: string;
  coverImageUrl?: string | null;
}

export function buildBlogPostingSchema(input: BlogPostingInput) {
  const url = `${BASE_URL}/blog/${input.slug}`;

  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": `${url}#article`,
    headline: input.title,
    description: input.description,
    url,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": url
    },
    datePublished: input.publishedAt ?? input.updatedAt,
    dateModified: input.updatedAt,
    ...(input.coverImageUrl ? { image: [input.coverImageUrl] } : {}),
    author: {
      "@id": `${BASE_URL}/#person`
    },
    publisher: {
      "@id": `${BASE_URL}/#person`
    }
  };
}

interface BreadcrumbItem {
  name: string;
  href: string;
}

export function buildBreadcrumbSchema(items: BreadcrumbItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${BASE_URL}${item.href}`
    }))
  };
}

interface FaqEntry {
  question: string;
  answer: string;
}

export function buildFaqSchema(items: FaqEntry[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer
      }
    }))
  };
}

export function buildSpeakableSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "SpeakableSpecification",
    xpath: [
      "/html/head/title",
      "/html/body/main/section[@id='about-me']//p"
    ],
    cssSelector: [
      "#about-me p"
    ]
  };
}
