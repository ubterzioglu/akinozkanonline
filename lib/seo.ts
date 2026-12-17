import "server-only";

import type { Metadata } from "next";
import { localePaths, siteLocales } from "@/content/locales";
import { SITE_URL } from "@/lib/site-url";
import type { SiteLocale } from "@/types/contact";

export const BASE_URL = SITE_URL;
export const SITE_NAME = "Akın Özkan";
export const SITE_PUBLISHED_AT = "2026-12-17";
export const SITE_LAST_UPDATED = "2026-12-17";
export const SEARCH_INDEX_DISALLOW_PATHS = ["/admin", "/admin/"] as const;

export const AI_CRAWLERS: readonly string[] = [
  "Googlebot",
  "Google-Extended",
  "OAI-SearchBot",
  "GPTBot",
  "ChatGPT-User",
  "ClaudeBot",
  "Claude-Web",
  "anthropic-ai",
  "PerplexityBot",
  "Perplexity-User",
  "CCBot",
  "Applebot-Extended",
  "Bytespider",
  "Amazonbot",
  "cohere-ai",
  "Meta-ExternalAgent"
];

export const defaultKeywords = [
  "Akın Özkan",
  "Strategy Execution",
  "OKR",
  "Governance",
  "Organizational Transformation",
  "Project to Product",
  "Strategy Manager Istanbul"
];

const openGraphLocales: Record<SiteLocale, string> = {
  en: "en_US",
  tr: "tr_TR"
};

interface PageSeoInput {
  title?: string;
  description?: string;
  keywords?: string[];
  canonical?: string;
  noIndex?: boolean;
  ogImage?: string;
  ogType?: "website" | "article" | "profile";
  locale?: SiteLocale;
  hasTranslations?: boolean;
  alternateTypes?: Record<string, string | URL>;
}

function buildCanonical(path?: string): string {
  if (!path) return BASE_URL;
  if (path.startsWith("https://") || path.startsWith("http://")) return path;
  return `${BASE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}

export function buildMetadata(input: PageSeoInput = {}): Metadata {
  const title = input.title ?? `${SITE_NAME}, Strategy Execution Manager`;
  const description =
    input.description ??
    "Akın Özkan is a strategy execution and transformation manager in Istanbul with 14+ years in automotive and IT.";
  const canonical = buildCanonical(input.canonical);
  const ogType = input.ogType ?? "website";

  // When no explicit ogImage is passed, fall back to the file-based
  // opengraph-image route so every page ships an og:image and twitter:image —
  // the file convention alone only covers the route segment it lives in.
  const ogImageUrl = input.ogImage ?? `${BASE_URL}/opengraph-image`;
  const ogImages = [{ url: ogImageUrl, width: 1200, height: 630, alt: title }];

  return {
    title: {
      default: title,
      template: `%s | ${SITE_NAME}`
    },
    description,
    keywords: input.keywords ?? defaultKeywords,
    authors: [{ name: SITE_NAME, url: BASE_URL }],
    creator: SITE_NAME,
    metadataBase: new URL(BASE_URL),
    alternates: {
      canonical,
      languages: {
        ...(input.hasTranslations
          ? Object.fromEntries(siteLocales.map((locale) => [locale, buildCanonical(localePaths[locale])]))
          : { [input.locale ?? "en"]: canonical }),
        "x-default": input.hasTranslations ? buildCanonical(localePaths.en) : canonical
      },
      types: {
        "application/rss+xml": `${BASE_URL}/rss.xml`,
        ...input.alternateTypes
      }
    },
    icons: {
      icon: "/icon",
      apple: "/apple-icon"
    },
    robots: input.noIndex
      ? { index: false, follow: false }
      : {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            "max-snippet": -1,
            "max-image-preview": "large",
            "max-video-preview": -1
          }
        },
    openGraph: {
      title,
      description,
      url: canonical,
      siteName: SITE_NAME,
      type: ogType,
      locale: openGraphLocales[input.locale ?? "en"],
      images: ogImages
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImageUrl]
    }
  };
}
