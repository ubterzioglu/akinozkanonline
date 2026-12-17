"use client";

import type { ReactNode } from "react";

import { SpotlightGroups } from "@/components/spotlight/spotlight-groups";
import { SpotlightControls, SpotlightStage } from "@/components/spotlight/spotlight-stage";
import { useSpotlightRail } from "@/components/spotlight/use-spotlight-rail";

const DWELL_SECONDS = 18;
const SIDE_LIGHT = 0.28;

export interface AboutSlide {
  id: string;
  group: string;
  card: ReactNode;
}

interface AboutRailProps {
  slides: readonly AboutSlide[];
}

export function AboutRail({ slides }: Readonly<AboutRailProps>) {
  const rail = useSpotlightRail({ count: slides.length, dwellSeconds: DWELL_SECONDS, sideLight: SIDE_LIGHT });

  return (
    <div ref={rail.regionRef}>
      <SpotlightStage rail={rail} label="About Akın Özkan">
        {slides.map((slide, index) => (
          <li key={slide.id} data-rail-item={index} className="rail-item w-[90vw] max-w-[64rem] sm:w-[84vw]">
            <div data-rail-card className="rail-card flex-1">
              {slide.card}
            </div>
          </li>
        ))}
      </SpotlightStage>

      <div className="site-container mt-6 space-y-6">
        <SpotlightControls rail={rail} noun="card" />
        <SpotlightGroups rail={rail} groups={slides.map((slide) => slide.group)} />
      </div>
    </div>
  );
}
