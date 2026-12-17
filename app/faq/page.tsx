import type { Metadata } from "next";

import { FaqSection } from "@/components/faq-section";
import { JsonLd } from "@/components/json-ld";
import { PageHero } from "@/components/page-hero";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { faqItems } from "@/content/profile";
import { buildMetadata } from "@/lib/seo";
import { buildBreadcrumbSchema, buildFaqSchema } from "@/lib/structured-data";

export const metadata: Metadata = buildMetadata({
  title: "Frequently asked questions",
  description:
    "Short answers about Akın Özkan: work, education, languages and how to get in touch.",
  canonical: "/faq"
});

export default function FaqPage() {
  return (
    <main id="main-content" className="page-shell theme-dark">
      <JsonLd
        id="json-ld-faq"
        schema={[
          buildBreadcrumbSchema([
            { name: "Home", href: "/" },
            { name: "FAQ", href: "/faq" }
          ]),
          buildFaqSchema(faqItems.map((item) => ({ question: item.question, answer: item.answer })))
        ]}
      />
      <SiteHeader />
      <PageHero eyebrow="FAQ" title="Frequently asked questions" />
      <FaqSection items={faqItems} showIntro={false} />
      <SiteFooter />
    </main>
  );
}
