
import { LocaleLinks } from "@/components/locale-links";
import { landingUi, type LandingLocale } from "@/content/landing-ui";
import { siteMeta } from "@/content/site";

interface LandingHeaderProps {
  locale: LandingLocale;
}

export function LandingHeader({ locale }: Readonly<LandingHeaderProps>) {
  const ui = landingUi[locale];

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-night text-white">
      <div className="site-container flex h-[4.5rem] items-center justify-between gap-6">
        <a href="#top" className="inline-flex min-h-[44px] items-center gap-2.5" aria-label={ui.homeLabel}>
          <span className="text-[1.35rem] font-semibold tracking-[-0.04em]">{siteMeta.name}</span>
        </a>
        <div className="flex items-center gap-2">
          <nav aria-label={ui.navigationLabel} className="hidden md:block">
            <ul className="flex items-center gap-1">
              {[ui.profile, ui.skills, ui.projects, ui.education, ui.contact].map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    className="inline-flex min-h-[44px] items-center rounded-full px-3 text-[0.95rem] font-medium text-white/80 transition hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <LocaleLinks current={locale} label={ui.languageLabel} />
        </div>
      </div>
    </header>
  );
}
