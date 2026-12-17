interface SectionIntroProps {
  eyebrow: string;
  title: string;
  emphasis: string;
  intro?: string;
  tone?: "light" | "dark";
}

export function SectionIntro({ eyebrow, title, emphasis, intro, tone = "light" }: Readonly<SectionIntroProps>) {
  const headingColor = tone === "dark" ? "text-white" : "text-ink";
  const introColor = tone === "dark" ? "text-white/65" : "text-ink/60";

  return (
    <div className="reveal-on-scroll grid gap-6 lg:grid-cols-2 lg:items-end lg:gap-16">
      <div>
        <p className="eyebrow">{eyebrow}</p>
        <h2
          className={`mt-5 font-body text-[clamp(2.25rem,5.4vw,4.25rem)] font-light leading-[1.02] tracking-[-0.035em] ${headingColor}`}
        >
          {title} <span className="block font-semibold">{emphasis}</span>
        </h2>
      </div>
      {intro ? (
        <p className={`max-w-xl text-[clamp(1rem,1.6vw,1.2rem)] font-light leading-relaxed ${introColor} lg:pb-2`}>
          {intro}
        </p>
      ) : null}
    </div>
  );
}
