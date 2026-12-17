import Link from "next/link";

import { localeNames, localePaths, siteLocales } from "@/content/locales";
import type { SiteLocale } from "@/types/contact";

interface LocaleLinksProps {
  current: SiteLocale;
  label: string;
}

export function LocaleLinks({ current, label }: Readonly<LocaleLinksProps>) {
  return (
    <nav aria-label={label}>
      <ul className="flex items-center">
        {siteLocales
          .filter((locale) => locale !== current)
          .map((locale) => (
            <li key={locale}>
              <Link
                href={localePaths[locale]}
                lang={locale}
                hrefLang={locale}
                aria-label={localeNames[locale]}
                title={localeNames[locale]}
                className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full text-[0.9rem] font-medium uppercase text-white/80 transition hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
              >
                {locale}
              </Link>
            </li>
          ))}
      </ul>
    </nav>
  );
}
