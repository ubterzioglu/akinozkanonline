import { CalendarDays, MapPin, Star } from "lucide-react";

import { CardPoints, CardShell } from "@/components/spotlight/rail-card";
import type { ExperienceItem, LifeOrigin } from "@/types/site";

export function OriginCard({ origin }: Readonly<{ origin: LifeOrigin }>) {
  return (
    <CardShell>
      <div className="flex h-full flex-col gap-6 pt-6 sm:justify-center sm:pt-0 lg:grid lg:grid-cols-[auto_minmax(0,1fr)] lg:items-center lg:gap-14">
        <p className="text-[clamp(3.25rem,9vw,7.5rem)] font-semibold leading-none tracking-[-0.06em] text-ink">
          {origin.figure}
        </p>
        <div>
          <h3 className="font-body text-2xl font-semibold leading-tight text-ink sm:text-3xl">{origin.title}</h3>
          <p className="mt-2 text-base font-semibold text-accent sm:text-lg">{origin.subtitle}</p>
          <div className="mt-5">
            <CardPoints points={origin.highlights} />
          </div>
        </div>
      </div>
    </CardShell>
  );
}

export function CareerCard({ item }: Readonly<{ item: ExperienceItem }>) {
  return (
    <CardShell>
      <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
        <div>
          <h3 className="font-body text-xl font-semibold leading-tight text-ink sm:text-3xl">{item.role}</h3>
          <p className="mt-1.5 text-base font-semibold text-accent sm:text-lg">{item.company}</p>
        </div>
        <div className="flex flex-wrap gap-x-5 gap-y-1.5 text-sm text-ink/75 sm:text-base md:flex-col md:items-end">
          <p className="inline-flex items-center gap-2">
            <CalendarDays className="h-4 w-4 text-accent" aria-hidden="true" />
            {item.period}
          </p>
          <p className="inline-flex items-center gap-2">
            <MapPin className="h-4 w-4 text-accent" aria-hidden="true" />
            {item.location}
          </p>
        </div>
      </div>

      <div className="mt-5 grid gap-5 lg:grid-cols-[minmax(0,1fr)_13.5rem] lg:items-start lg:gap-8">
        <div>
          <p className="mb-3 inline-flex items-center gap-2 text-sm font-semibold text-ink/75">
            <Star className="h-4 w-4 text-accent" aria-hidden="true" />
            Responsibilities & Achievements
          </p>
          <CardPoints points={item.highlights} />
        </div>

        {item.keywords.length > 0 ? (
          <div className="hidden sm:block">
            <p className="mb-3 text-sm font-semibold text-ink/75">Key words</p>
            <ul className="flex flex-wrap gap-2 lg:flex-col">
              {item.keywords.map((keyword, index) => (
                <li
                  key={`${index}-${keyword}`}
                  className="rounded-full border border-ink/25 px-3 py-1.5 text-[0.8125rem] font-medium leading-5 text-ink/90 lg:px-4"
                >
                  {keyword}
                </li>
              ))}
            </ul>
          </div>
        ) : null}
      </div>
    </CardShell>
  );
}
