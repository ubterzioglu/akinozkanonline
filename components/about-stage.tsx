import { SectionIntro } from "@/components/section-intro";
import { AboutRail, type AboutSlide } from "@/components/spotlight/about-rail";
import { CardPoints, CardShell } from "@/components/spotlight/rail-card";
import type { HomePageContent } from "@/types/page-content";
import type { AboutSection } from "@/types/site";

const MAX_POINTS_PER_CARD = 6;

interface AboutStageProps {
  content: HomePageContent["about"];
}

interface AboutCardProps {
  title: string;
  points: readonly string[];
  part: number;
  partCount: number;
}

function splitEvenly(items: readonly string[]): string[][] {
  const partCount = Math.max(1, Math.ceil(items.length / MAX_POINTS_PER_CARD));
  const size = Math.ceil(items.length / partCount);
  return Array.from({ length: partCount }, (_, part) => items.slice(part * size, (part + 1) * size));
}

function AboutCard({ title, points, part, partCount }: Readonly<AboutCardProps>) {
  const Title = part === 1 ? "h3" : "p";

  return (
    <CardShell>
      <div className="flex h-full flex-col gap-5 lg:grid lg:grid-cols-[18rem_minmax(0,1fr)] lg:items-center lg:gap-14">
        <div>
          <Title className="hyphens-auto text-balance break-words font-body text-[clamp(1.5rem,3vw,2.5rem)] font-semibold leading-[1.1] tracking-[-0.035em] text-ink">
            {title}
          </Title>
          {partCount > 1 ? (
            <p className="mt-3 text-sm font-medium text-ink/65">
              Part {part} of {partCount}
            </p>
          ) : null}
        </div>
        <CardPoints points={points} />
      </div>
    </CardShell>
  );
}

function buildAboutSlides(sections: readonly AboutSection[]): AboutSlide[] {
  return sections.flatMap((section, sectionIndex) => {
    const parts = splitEvenly(section.items);

    return parts.map((points, index) => ({
      id: `${sectionIndex}-${index}`,
      group: section.title,
      card: <AboutCard title={section.title} points={points} part={index + 1} partCount={parts.length} />
    }));
  });
}

export function AboutStage({ content }: Readonly<AboutStageProps>) {
  return (
    <section id="about-me" className="scroll-mt-24 py-20 sm:py-28">
      <div className="site-container">
        <SectionIntro
          eyebrow={content.eyebrow}
          title={content.title}
          emphasis={content.emphasis}
          intro={content.intro}
        />
      </div>
      <div className="mt-10">
        <AboutRail slides={buildAboutSlides(content.sections)} />
      </div>
    </section>
  );
}
