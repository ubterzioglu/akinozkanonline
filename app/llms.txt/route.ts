import { contactEmail, educationItems, experienceItems, heroSummary, linkedInUrl } from "@/content/profile";
import { BASE_URL, SITE_LAST_UPDATED, SITE_NAME } from "@/lib/seo";

export const revalidate = 86400;

const experience = experienceItems
  .map((item) => `- ${item.role}, ${item.company} (${item.period}): ${item.summary}`)
  .join("\n");
const education = educationItems
  .map((item) => `- ${item.degree}, ${item.school} (${item.period})`)
  .join("\n");

const LLMS_TXT = `# ${SITE_NAME}

> ${heroSummary}

Last updated: ${SITE_LAST_UPDATED}

## Experience

${experience}

## Education

${education}

## Key pages

- [Home](${BASE_URL}/): about, experience, skills, projects, education and contact.
- [Turkish page](${BASE_URL}/tr)
- [FAQ](${BASE_URL}/faq)

## Contact

- Email: ${contactEmail}
- LinkedIn: ${linkedInUrl}
`;

export function GET() {
  return new Response(LLMS_TXT, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=86400"
    }
  });
}
