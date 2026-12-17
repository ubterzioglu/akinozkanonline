import { BASE_URL, SITE_LAST_UPDATED, SITE_NAME } from "@/lib/seo";
import { buildPersonSchema } from "@/lib/structured-data";

export const revalidate = 86400;

export function GET() {
  return Response.json(
    {
      name: SITE_NAME,
      description: buildPersonSchema().description,
      url: BASE_URL,
      lastUpdated: SITE_LAST_UPDATED
    },
    { headers: { "Cache-Control": "public, max-age=86400" } }
  );
}
