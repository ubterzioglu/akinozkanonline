import { Fragment } from "react";

import type { HomePageContent } from "@/types/page-content";

interface ManifestoWord {
  text: string;
  emphasis: boolean;
}

function splitWords(text: string, emphasis: boolean): ManifestoWord[] {
  return text.split(/\s+/).filter(Boolean).map((word) => ({ text: word, emphasis }));
}

interface ManifestoBandProps {
  content: HomePageContent["manifesto"];
}

export function ManifestoBand({ content }: Readonly<ManifestoBandProps>) {
  const manifestoWords = [
    ...splitWords(`${content.lead} ${content.body}`, false),
    ...splitWords(content.emphasis, true)
  ];

  return (
    <section aria-label="How I think about work" className="band-dark py-28 sm:py-36">
      <div className="site-container text-center">
        <p className="mx-auto max-w-4xl text-[clamp(1.9rem,4.6vw,3.75rem)] font-light leading-[1.12] tracking-[-0.03em] text-white">
          {manifestoWords.map((word, index) => (
            <Fragment key={`${word.text}-${index}`}>
              <span className={`manifesto-word inline-block ${word.emphasis ? "font-semibold" : ""}`}>{word.text}</span>
              {index < manifestoWords.length - 1 ? " " : null}
            </Fragment>
          ))}
        </p>
      </div>
    </section>
  );
}

interface ClosingCtaBandProps {
  content: HomePageContent["closing"];
  hasSlots: boolean;
}

export function ClosingCtaBand({ content, hasSlots }: Readonly<ClosingCtaBandProps>) {
  return (
    <section aria-label="Get in touch" className="band-dark py-28 sm:py-36">
      <div className="site-container text-center">
        <h2 className="reveal-on-scroll text-[clamp(2.75rem,7vw,6rem)] font-light leading-none tracking-[-0.045em] text-white">
          {content.title} <span className="font-semibold">{content.emphasis}</span>
        </h2>
        <p className="mx-auto mt-8 max-w-xl text-[clamp(1rem,1.6vw,1.2rem)] font-light leading-relaxed text-white/60">
          Send me a message{hasSlots ? " or pick a free slot for a call" : ""}.
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <a href="#contact" className="btn-pill">
            Contact
          </a>
          {hasSlots ? (
            <a href="#book-appointment" className="btn-pill-ghost">
              Book a call
            </a>
          ) : null}
        </div>
      </div>
    </section>
  );
}
