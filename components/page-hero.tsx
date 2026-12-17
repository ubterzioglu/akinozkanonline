import type { ReactNode } from "react";

interface PageHeroProps {
  eyebrow: string;
  title: string;
  intro?: ReactNode;
}

export function PageHero({ eyebrow, title, intro }: Readonly<PageHeroProps>) {
  return (
    <section className="band-dark">
      <div className="site-container pb-12 pt-16 sm:pb-16 sm:pt-24">
        <p className="eyebrow hero-rise">{eyebrow}</p>
        <h1 className="hero-rise mt-5 text-[clamp(2.75rem,7vw,5.5rem)] font-light leading-[1] tracking-[-0.045em] text-white [animation-delay:90ms]">
          {title}
        </h1>
        {intro ? (
          <div className="hero-rise mt-6 max-w-2xl text-[clamp(1.05rem,1.5vw,1.2rem)] leading-relaxed text-white/70 [animation-delay:180ms]">
            {intro}
          </div>
        ) : null}
      </div>
    </section>
  );
}
