import type { SectionHeading } from "@/types/page-content";
import type { CvLink } from "@/types/site";
import { SectionIntro } from "@/components/section-intro";

interface CvLinksSectionProps {
  heading: SectionHeading;
  links: readonly Pick<CvLink, "label" | "href" | "languageCode">[];
}

export function CvLinksSection({ heading, links }: Readonly<CvLinksSectionProps>) {
  return (
    <section id="my-cv" className="scroll-mt-24 py-20 sm:py-28">
      <div className="site-container">
        <SectionIntro eyebrow={heading.eyebrow} title={heading.title} emphasis={heading.emphasis} />
        <ul className="mt-12 grid gap-4 sm:grid-cols-2">
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${link.label}, PDF (opens in a new tab)`}
                className="group flex h-full items-center justify-between gap-6 rounded-[1.35rem] border border-line/80 bg-white/82 p-6 transition hover:border-accent/45 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/60 sm:rounded-[1.6rem]"
              >
                <span className="min-w-0">
                  <span className="block font-body text-[clamp(1.4rem,5vw,1.875rem)] font-semibold text-ink">{link.label}</span>
                  <span className="mt-2 block text-base text-ink/70">PDF</span>
                </span>
                <span aria-hidden="true" className="flex-none text-[clamp(2rem,6vw,3rem)] font-light tracking-[-0.04em] text-ink/50 transition-colors group-hover:text-ink">
                  {link.languageCode}
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
