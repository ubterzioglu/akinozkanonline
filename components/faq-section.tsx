import { SectionIntro } from "@/components/section-intro";

interface FaqItem {
  question: string;
  answer: string;
}

interface FaqSectionProps {
  items: readonly FaqItem[];
  showIntro?: boolean;
}

export function FaqSection({ items, showIntro = true }: FaqSectionProps) {
  const QuestionHeading = showIntro ? "h3" : "h2";

  return (
    <section id="faq" className="scroll-mt-24 py-20 sm:py-28">
      <div className="site-container">
        <div>
          {showIntro ? <SectionIntro eyebrow="FAQ" title="Frequently asked" emphasis="questions" /> : null}
          <div className={`${showIntro ? "mt-8" : ""} space-y-4`}>
            {items.map((item, index) => (
              <details
                key={item.question}
                open={index === 0}
                className="group rounded-[1.35rem] border border-line/80 bg-paper/70"
              >
                <summary className="flex cursor-pointer list-none select-none items-center justify-between gap-4 px-5 py-5">
                  <QuestionHeading className="font-body text-[clamp(1rem,3vw,1.2rem)] font-semibold text-ink">
                    {item.question}
                  </QuestionHeading>
                  <span className="flex h-8 w-8 flex-none items-center justify-center rounded-full border border-line/80 bg-paper text-ink/60 transition group-open:rotate-180">
                    <svg viewBox="0 0 20 20" fill="currentColor" className="h-4 w-4" aria-hidden="true">
                      <path fillRule="evenodd" d="M5.22 8.22a.75.75 0 0 1 1.06 0L10 11.94l3.72-3.72a.75.75 0 1 1 1.06 1.06l-4.25 4.25a.75.75 0 0 1-1.06 0L5.22 9.28a.75.75 0 0 1 0-1.06Z" clipRule="evenodd" />
                    </svg>
                  </span>
                </summary>
                <div className="border-t border-line/60 px-5 py-4 text-sm leading-7 text-ink/68">
                  {item.answer}
                </div>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
