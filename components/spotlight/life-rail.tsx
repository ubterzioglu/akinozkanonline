"use client";

import type { ReactNode } from "react";

import { SpotlightGroups } from "@/components/spotlight/spotlight-groups";
import { SpotlightControls, SpotlightStage } from "@/components/spotlight/spotlight-stage";
import { useSpotlightRail } from "@/components/spotlight/use-spotlight-rail";

const DWELL_SECONDS = 11;
const SIDE_LIGHT = 0.28;

export interface LifeSlide {
  id: string;
  stage: string;
  card: ReactNode;
}

interface LifeRailProps {
  slides: readonly LifeSlide[];
}

export function LifeRail({ slides }: Readonly<LifeRailProps>) {
  const rail = useSpotlightRail({ count: slides.length, dwellSeconds: DWELL_SECONDS, sideLight: SIDE_LIGHT });

  return (
    <div ref={rail.regionRef}>
      <SpotlightStage rail={rail} label="Career, from the first step to the latest role">
        {slides.map((slide, index) => (
          <li key={slide.id} data-rail-item={index} className="rail-item w-[90vw] max-w-[64rem] sm:w-[84vw]">
            <div data-rail-card className="rail-card flex-1">
              {slide.card}
            </div>
          </li>
        ))}
      </SpotlightStage>

      <div className="site-container mt-6 space-y-6">
        <SpotlightControls rail={rail} noun="station" />
        <SpotlightGroups rail={rail} groups={slides.map((slide) => slide.stage)} />
      </div>
    </div>
  );
}
