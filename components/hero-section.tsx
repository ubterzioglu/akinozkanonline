import Image from "next/image";

import { ContactIconLinks } from "@/components/contact-icon-links";
import { CountUp } from "@/components/count-up";
import { siteMeta } from "@/content/site";
import { contactItems } from "@/content/profile";
import type { HeroContent } from "@/types/page-content";
import type { CvLink, HeroUi } from "@/types/site";

const chipPositions = [
  "left-[2%] top-[14%]",
  "right-[0%] top-[34%]",
  "left-[0%] top-[58%]",
  "right-[4%] top-[74%]"
] as const;

const chipFloatTimings = [
  "[animation-duration:8s] [animation-delay:-1s]",
  "[animation-duration:9s] [animation-delay:-4s]",
  "[animation-duration:7.5s] [animation-delay:-2.5s]",
  "[animation-duration:8.5s] [animation-delay:-6s]"
] as const;

const chipEntranceDelays = [
  "[animation-delay:900ms]",
  "[animation-delay:1010ms]",
  "[animation-delay:1120ms]",
  "[animation-delay:1230ms]"
] as const;

const metricDelays = [0, 90, 180, 270, 360] as const;

const heroContactItems = [
  ...contactItems.filter((item) => item.label === "LinkedIn"),
  ...contactItems.filter((item) => item.label !== "LinkedIn")
];

export type HeroCvLink = Pick<CvLink, "label" | "shortLabel" | "href">;

interface HeroSectionProps {
  content: HeroContent;
  ui: HeroUi;
  cvLinks: readonly HeroCvLink[];
}

export function HeroSection({ content, ui, cvLinks }: Readonly<HeroSectionProps>) {
  const nameParts = siteMeta.fullName.split(" ");
  const surname = nameParts[nameParts.length - 1];
  const givenNames = nameParts.slice(0, -1);

  return (
    <section id="top" className="band-dark">
      <div className="hero-glow pointer-events-none absolute inset-0 -z-10" aria-hidden="true" />

      <div className="site-container grid items-center gap-12 pb-16 pt-14 lg:grid-cols-[1.05fr_1fr] lg:gap-10 lg:py-16">
        <div>
          <p className="eyebrow hero-rise">
            {content.eyebrow}
          </p>
          <h1 className="mt-6 font-body text-[clamp(3rem,8.4vw,6.25rem)] font-light leading-[0.98] tracking-[-0.045em] text-white">
            <span className="hero-line">
              <span className="[animation-delay:120ms]">{givenNames.join(" ")}</span>
            </span>{" "}
            <span className="hero-line">
              <span className="font-semibold [animation-delay:210ms]">{surname}.</span>
            </span>
          </h1>
          <p className="hero-rise mt-8 max-w-xl text-[clamp(1.05rem,1.5vw,1.25rem)] leading-relaxed text-white/70 [animation-delay:420ms]">
            {content.valueProposition}
          </p>
          <div className="hero-rise mt-10 flex flex-wrap gap-2.5 sm:gap-3 [animation-delay:520ms]">
            <a href={ui.contactAction.href} className="btn-pill px-5 sm:px-6">
              {ui.contactAction.label}
            </a>
            {cvLinks.map((cv) => (
              <a
                key={cv.href}
                href={cv.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${cv.label} (${ui.newTabHint})`}
                className="btn-pill-ghost px-5 sm:px-6"
              >
                {cv.shortLabel}
              </a>
            ))}
          </div>
          <div className="hero-rise mt-6 [animation-delay:600ms]">
            <ContactIconLinks
              items={heroContactItems}
              labels={ui.contactLabels}
              newTabHint={ui.newTabHint}
              tone="dark"
              className="gap-2.5 sm:gap-3"
            />
          </div>
        </div>

        <div className="hero-portrait relative mx-auto aspect-square w-full max-w-[34rem] [animation-delay:150ms]">
          <div className="dot-field absolute inset-0 rounded-full" aria-hidden="true" />
          <div className="absolute inset-[12%] rounded-full bg-white/[0.04] blur-2xl" aria-hidden="true" />
          <Image
            src="/akin-ozkan.webp"
            alt={ui.imageAlt}
            width={1080}
            height={1080}
            priority
            sizes="(min-width: 1024px) 34rem, 90vw"
            className="relative z-10 m-[7%] h-[86%] w-[86%] select-none rounded-full object-cover grayscale"
          />
          {content.keywords.slice(0, chipPositions.length).map((keyword, index) => (
            <span
              key={keyword}
              className={`hero-chip-float absolute z-20 hidden sm:block ${chipPositions[index]} ${chipFloatTimings[index]}`}
            >
              <span
                className={`hero-chip inline-flex items-center gap-2 rounded-full border border-white/15 bg-night/70 px-4 py-2 text-sm font-medium text-white/90 backdrop-blur-md ${chipEntranceDelays[index]}`}
              >
                <span className="h-1.5 w-1.5 rounded-full bg-white/90" aria-hidden="true" />
                {keyword}
              </span>
            </span>
          ))}
        </div>
      </div>

      <div className="site-container">
        <dl className="hero-rise grid grid-cols-1 gap-x-6 gap-y-10 border-t border-white/10 py-12 sm:grid-cols-2 lg:grid-cols-5 [animation-delay:700ms]">
          {content.metrics.map((metric, index) => (
            <div key={`${metric.value}-${index}`} className="flex flex-col">
              <dt className="order-2 mt-3 max-w-[18rem] text-base leading-relaxed text-white/65">{metric.label}</dt>
              <dd className="order-1 whitespace-nowrap text-[clamp(2.25rem,3.2vw,2.75rem)] font-semibold leading-none tracking-[-0.04em] text-white">
                <CountUp value={metric.value} locale={ui.locale} notBeforeMs={900 + metricDelays[index % metricDelays.length]} />
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
