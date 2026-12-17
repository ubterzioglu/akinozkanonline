import type { ReactNode } from "react";

import type { HomePageContent } from "@/types/page-content";
import type { ContactItem } from "@/types/site";
import { ContactDetailList } from "@/components/contact-detail-list";
import { SectionIntro } from "@/components/section-intro";

interface ContactSectionProps {
  content: HomePageContent["contact"];
  contactItems: readonly ContactItem[];
  formAnchorId?: string;
  children?: ReactNode;
}

export function ContactSection({ content, contactItems, formAnchorId, children }: Readonly<ContactSectionProps>) {
  return (
    <section id="contact" className="scroll-mt-24 py-20 sm:py-28">
      <div className="site-container">
        <div>
          <SectionIntro eyebrow={content.eyebrow} title={content.title} emphasis={content.emphasis} />
          <div className="mt-12 grid gap-12 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16">
          <div className="flex flex-col">
            <h3 className="text-lg font-semibold text-ink">Reach me directly</h3>
            <p className="mt-2 max-w-sm text-base leading-relaxed text-ink/60">{content.directText}</p>
            <ContactDetailList items={contactItems} className="mt-6 flex-1" />
          </div>
          {children ? (
            <div id={formAnchorId} className="scroll-mt-24">
              <h3 className="text-lg font-semibold text-ink">Send a message</h3>
              <div className="mt-6">{children}</div>
            </div>
          ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}
