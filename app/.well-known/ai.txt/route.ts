import { AI_CRAWLERS, BASE_URL, SEARCH_INDEX_DISALLOW_PATHS } from "@/lib/seo";

export const revalidate = 86400;

const disallowRules = SEARCH_INDEX_DISALLOW_PATHS.map((path) => `Disallow: ${path}`).join("\n");
const crawlerRules = AI_CRAWLERS.map((userAgent) => `User-Agent: ${userAgent}\nAllow: /\n${disallowRules}`).join("\n\n");

const AI_TXT = `${crawlerRules}

Sitemap: ${BASE_URL}/sitemap.xml
`;

export function GET() {
  return new Response(AI_TXT, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=86400"
    }
  });
}
