import { SITE_URL } from "@/lib/site-url";

export const revalidate = 86400;

const SECURITY_TXT = `Contact: mailto:akin_ozkn@hotmail.com
Expires: 2027-12-31T23:59:59.000Z
Preferred-Languages: en, de, tr
Canonical: ${SITE_URL}/.well-known/security.txt
Policy: ${SITE_URL}/privacy
`;

export function GET() {
  return new Response(SECURITY_TXT, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=86400"
    }
  });
}
