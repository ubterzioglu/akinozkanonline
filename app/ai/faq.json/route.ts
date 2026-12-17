import { faqItems } from "@/content/profile";

export const revalidate = 86400;

export function GET() {
  return Response.json(
    { faqs: faqItems.map(({ question, answer }) => ({ question, answer })) },
    { headers: { "Cache-Control": "public, max-age=86400" } }
  );
}
