"use client";

import { CardShell } from "@/components/spotlight/rail-card";
import { SpotlightGroups } from "@/components/spotlight/spotlight-groups";
import { SpotlightControls, SpotlightStage } from "@/components/spotlight/spotlight-stage";
import { useSpotlightRail } from "@/components/spotlight/use-spotlight-rail";

const DWELL_SECONDS = 4.5;
const SIDE_LIGHT = 0.45;

export interface SkillSlide {
  id: string;
  name: string;
  group: string;
  sentence?: string;
}

interface SkillRailProps {
  slides: readonly SkillSlide[];
}

function SkillCard({ slide }: Readonly<{ slide: SkillSlide }>) {
  return (
    <CardShell>
      <div className="flex h-full flex-col items-center justify-center py-8 text-center sm:py-12">
        <div className="w-full">
          <p className="text-sm font-medium text-ink/65">{slide.group}</p>
          <h3 className="mt-1 font-body text-[clamp(1.75rem,4.5vw,3rem)] font-semibold leading-[1.1] tracking-[-0.04em] text-ink">
            {slide.name}
          </h3>
          {slide.sentence ? (
            <p className="mx-auto mt-4 max-w-[28rem] text-balance text-base leading-7 text-ink/80 sm:text-lg">{slide.sentence}</p>
          ) : null}
        </div>
      </div>
    </CardShell>
  );
}

export function SkillRail({ slides }: Readonly<SkillRailProps>) {
  const rail = useSpotlightRail({ count: slides.length, dwellSeconds: DWELL_SECONDS, sideLight: SIDE_LIGHT });

  return (
    <div ref={rail.regionRef}>
      <SpotlightStage rail={rail} label="Skills, one at a time">
        {slides.map((slide, index) => (
          <li key={slide.id} data-rail-item={index} className="rail-item w-[76vw] max-w-[34rem] sm:w-[62vw]">
            <div data-rail-card className="rail-card flex-1">
              <SkillCard slide={slide} />
            </div>
          </li>
        ))}
      </SpotlightStage>

      <div className="site-container mt-6 space-y-6">
        <SpotlightControls rail={rail} noun="skill" />
        <SpotlightGroups rail={rail} groups={slides.map((slide) => slide.group)} />
      </div>
    </div>
  );
}
