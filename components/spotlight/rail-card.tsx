import type { ReactNode } from "react";

export function CardShell({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <article className="relative h-full overflow-hidden rounded-[1.7rem] border border-line bg-mist p-5 sm:p-8">
      <div data-rail-glow aria-hidden="true" className="rail-rim" />
      <div className="relative h-full">{children}</div>
    </article>
  );
}

export function CardPoints({ points }: Readonly<{ points: readonly string[] }>) {
  return (
    <ul className="space-y-1.5 sm:space-y-2">
      {points.map((point, index) => (
        <li key={`${index}-${point}`} className="flex items-start gap-2.5 sm:gap-3">
          <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-accent" />
          <p className="text-sm leading-[1.45] text-ink/80 sm:text-[0.95rem] sm:leading-6">{point}</p>
        </li>
      ))}
    </ul>
  );
}
