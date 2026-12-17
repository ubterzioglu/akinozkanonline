"use client";

import type { SpotlightRail } from "@/components/spotlight/use-spotlight-rail";

interface SpotlightGroupsProps {
  rail: SpotlightRail;
  groups: readonly string[];
}

export function SpotlightGroups({ rail, groups }: Readonly<SpotlightGroupsProps>) {
  const names = [...new Set(groups)];
  const activeName = groups[rail.activeIndex];

  return (
    <ul className="flex flex-wrap justify-center gap-2">
      {names.map((name) => {
        const isActive = name === activeName;

        return (
          <li key={name}>
            <button
              type="button"
              onClick={() => rail.goTo(groups.indexOf(name))}
              aria-current={isActive ? "true" : undefined}
              className={`min-h-[44px] rounded-full border px-4 py-2 text-sm font-medium transition-colors duration-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink/60 ${
                isActive ? "border-ink/70 text-ink" : "border-ink/15 text-ink/65 hover:border-ink/40 hover:text-ink"
              }`}
            >
              {name}
            </button>
          </li>
        );
      })}
    </ul>
  );
}
