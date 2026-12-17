import { SectionIntro } from "@/components/section-intro";
import { SkillRail, type SkillSlide } from "@/components/spotlight/skill-rail";
import type { HomePageContent } from "@/types/page-content";

interface TechStackProps {
  content: HomePageContent["techStack"];
}

function buildSkillSlides({ groups, skillNotes }: HomePageContent["techStack"]): SkillSlide[] {
  const sentences = new Map(skillNotes.map((note) => [note.skill, note.sentence] as const));

  return groups.flatMap((group, groupIndex) =>
    group.items
      .filter((name) => sentences.has(name))
      .map((name, index) => ({
        id: `${groupIndex}-${index}-${name}`,
        name,
        group: group.title,
        sentence: sentences.get(name)
      }))
  );
}

export function TechStack({ content }: Readonly<TechStackProps>) {
  const slides = buildSkillSlides(content);

  return (
    <>
      <div className="site-container">
        <SectionIntro eyebrow={content.eyebrow} title={content.title} emphasis={content.emphasis} intro={content.intro} />
      </div>
      {slides.length > 0 ? (
        <div className="mt-10">
          <SkillRail slides={slides} />
        </div>
      ) : null}
      <div className="site-container">
        <div className="mt-16 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {content.groups.map((group) => (
            <div key={group.title} className="border-t border-line pt-5">
              <h3 className="text-base font-semibold text-ink">{group.title}</h3>
              <ul className="mt-3 space-y-1.5 text-base text-ink/70">
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
