"use client";

import type { ReactNode } from "react";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";

import type { SpotlightRail } from "@/components/spotlight/use-spotlight-rail";

interface SpotlightStageProps {
  rail: SpotlightRail;
  label: string;
  children: ReactNode;
}

const controlClass =
  "inline-flex h-11 w-11 items-center justify-center rounded-full border border-ink/20 text-ink/80 transition hover:border-ink/55 hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink/60 active:scale-95";

export function SpotlightStage({ rail, label, children }: Readonly<SpotlightStageProps>) {
  return (
    <div
      ref={rail.stageRef}
      role="group"
      aria-roledescription="carousel"
      aria-label={label}
      tabIndex={0}
      onPointerDown={rail.onPointerDown}
      onPointerMove={rail.onPointerMove}
      onPointerUp={rail.onPointerUp}
      onPointerCancel={rail.onPointerCancel}
      onLostPointerCapture={rail.onPointerCancel}
      onKeyDown={rail.onKeyDown}
      onDragStart={(event) => event.preventDefault()}
      className="rail-stage"
    >
      <div data-rail-beam aria-hidden="true" className="rail-beam" />
      <div data-rail-beam aria-hidden="true" className="rail-lamp" />
      <div data-rail-beam aria-hidden="true" className="rail-pool" />
      <ul className="rail-track">{children}</ul>
      <div data-rail-beam aria-hidden="true" className="rail-haze" />
    </div>
  );
}

interface SpotlightControlsProps {
  rail: SpotlightRail;
  noun: string;
}

export function SpotlightControls({ rail, noun }: Readonly<SpotlightControlsProps>) {
  if (!rail.canMove) {
    return null;
  }

  return (
    <div className="flex items-center justify-center gap-3">
      <button type="button" className={controlClass} onClick={() => rail.move(-1)} aria-label={`Previous ${noun}`}>
        <ChevronLeft className="h-5 w-5" aria-hidden="true" />
      </button>
      <button
        type="button"
        className={controlClass}
        onClick={rail.togglePause}
        aria-label={rail.isPaused ? "Start automatic movement" : "Stop automatic movement"}
      >
        {rail.isPaused ? (
          <Play className="h-4 w-4" aria-hidden="true" />
        ) : (
          <Pause className="h-4 w-4" aria-hidden="true" />
        )}
      </button>
      <button type="button" className={controlClass} onClick={() => rail.move(1)} aria-label={`Next ${noun}`}>
        <ChevronRight className="h-5 w-5" aria-hidden="true" />
      </button>
    </div>
  );
}
