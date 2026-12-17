import { SectionIntro } from "@/components/section-intro";
import type { HomePageContent } from "@/types/page-content";

interface EducationSectionProps {
  content: HomePageContent["education"];
}

export function EducationSection({ content }: Readonly<EducationSectionProps>) {
  return (
    <section id="education" className="scroll-mt-24 py-20 sm:py-28">
      <div className="site-container">
        <SectionIntro eyebrow={content.eyebrow} title={content.title} emphasis={content.emphasis} />
        <ul className="mt-14 border-t border-line">
          {content.items.map((item) => (
            <li
              key={`${item.degree}-${item.period}`}
              className="grid gap-2 border-b border-line py-7 sm:grid-cols-[9rem_minmax(0,1fr)] sm:gap-10"
            >
              <p className="text-base tabular-nums text-ink/70">{item.period}</p>
              <div>
                <h3 className="text-xl font-semibold leading-tight tracking-[-0.02em] text-ink sm:text-2xl">{item.degree}</h3>
                <p className="mt-1 text-base font-medium text-ink/85">{item.school}</p>
                <p className="mt-2 text-base leading-relaxed text-ink/70">{item.detail}</p>
              </div>
            </li>
          ))}
        </ul>

        <h3 className="mt-20 text-2xl font-semibold tracking-[-0.03em] text-ink">{content.certificatesTitle}</h3>
        <ul className="mt-6 grid gap-x-8 sm:grid-cols-2 lg:grid-cols-3">
          {content.certificates.map((certificate) => (
            <li key={certificate} className="border-t border-line py-5 text-base font-semibold text-ink">
              {certificate}
            </li>
          ))}
        </ul>

        <h3 className="mt-16 text-2xl font-semibold tracking-[-0.03em] text-ink">{content.patentTitle}</h3>
        <p className="mt-4 max-w-3xl text-base leading-relaxed text-ink/75">{content.patent}</p>
      </div>
    </section>
  );
}
