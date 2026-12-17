import { SectionIntro } from "@/components/section-intro";
import { CareerCard, OriginCard } from "@/components/spotlight/life-cards";
import { LifeRail, type LifeSlide } from "@/components/spotlight/life-rail";
import type { ExperienceContent } from "@/types/page-content";

interface ExperienceSectionProps {
  content: ExperienceContent;
}

function buildLifeSlides({ origins, items }: ExperienceContent): LifeSlide[] {
  const originSlides = origins.map((origin, index) => ({
    id: `origin-${index}-${origin.title}`,
    stage: origin.stage || origin.title,
    card: <OriginCard origin={origin} />
  }));
  const careerSlides = items.map((item, index) => ({
    id: `career-${index}-${item.company}`,
    stage: item.stage || item.role,
    card: <CareerCard item={item} />
  }));

  return [...originSlides, ...[...careerSlides].reverse()];
}

export function ExperienceSection({ content }: Readonly<ExperienceSectionProps>) {
  return (
    <section id="experience" className="scroll-mt-24 py-20 sm:py-28">
      <div className="site-container">
        <SectionIntro eyebrow={content.eyebrow} title={content.title} emphasis={content.emphasis} />

        <p className="mt-10 max-w-3xl text-base leading-relaxed text-ink/70">{content.intro}</p>

        <dl className="mt-8 grid gap-4 sm:grid-cols-3">
          {content.stats.map((item, index) => (
            <div key={`${index}-${item.label}`} className="flex flex-col rounded-[1.5rem] border border-line bg-mist p-5 text-center">
              <dt className="order-2 mt-2 text-base text-ink/70">{item.label}</dt>
              <dd className="order-1 font-body text-3xl font-semibold text-ink">{item.value}</dd>
            </div>
          ))}
        </dl>
      </div>

      <div className="mt-10">
        <LifeRail slides={buildLifeSlides(content)} />
      </div>

      <div className="site-container mt-14">
        <div className="grid gap-8 rounded-[1.7rem] border border-line bg-mist p-6 sm:p-8 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] lg:items-center lg:gap-14">
          <div>
            <h3 className="font-body text-2xl font-semibold leading-tight text-ink sm:text-3xl">{content.closingTitle}</h3>
            <p className="mt-4 text-base leading-7 text-ink/75">{content.closingText}</p>
          </div>
          {content.closingPoints.length > 0 ? (
            <ul className="flex flex-wrap gap-2 lg:justify-end">
              {content.closingPoints.map((item, index) => (
                <li
                  key={`${index}-${item}`}
                  className="rounded-full border border-ink/25 px-4 py-1.5 text-sm font-medium text-ink/90"
                >
                  {item}
                </li>
              ))}
            </ul>
          ) : null}
        </div>
      </div>
    </section>
  );
}
