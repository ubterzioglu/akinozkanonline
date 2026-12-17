"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

import { LocaleLinks } from "@/components/locale-links";
import { localeNames, localePaths, siteLocales } from "@/content/locales";
import { primaryNavItems, siteMeta } from "@/content/site";

export function SiteHeader() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const update = () => setIsScrolled(window.scrollY > 12);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  const close = () => setIsOpen(false);

  return (
    <header
      className={`sticky top-0 z-50 border-b text-white transition-[background-color,border-color,backdrop-filter] duration-500 ${
        isScrolled || isOpen
          ? "border-white/10 bg-night/85 backdrop-blur-xl supports-[backdrop-filter]:bg-night/70"
          : "border-transparent bg-night"
      }`}
    >
      <div className="site-container flex h-[4.5rem] items-center justify-between gap-6">
        <Link href="/" className="inline-flex items-center gap-2.5" onClick={close}>
          <span className="text-[1.35rem] font-semibold tracking-[-0.04em]">{siteMeta.name}</span>
        </Link>

        <nav className="hidden md:block" aria-label="Primary">
          <ul className="flex items-center gap-1 text-[0.95rem] font-medium text-white/80">
            {primaryNavItems.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="inline-flex min-h-[40px] items-center rounded-full px-3.5 transition hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="hidden items-center gap-2 md:flex">
          <LocaleLinks current="en" label="Language" />
          <Link
            href="/#contact"
            className="inline-flex min-h-[40px] items-center rounded-full bg-white px-5 text-[0.9rem] font-semibold text-night transition hover:bg-white/85 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 focus-visible:ring-offset-2 focus-visible:ring-offset-night"
          >
            Contact
          </Link>
        </div>

        <button
          type="button"
          className="inline-flex min-h-[44px] items-center rounded-full border border-white/20 px-5 text-sm font-semibold transition active:scale-95 md:hidden"
          onClick={() => setIsOpen((open) => !open)}
          aria-expanded={isOpen}
          aria-controls="site-navigation"
        >
          {isOpen ? "Close" : "Menu"}
        </button>
      </div>

      <nav
        id="site-navigation"
        className={`h-[calc(100dvh-4.5rem)] overflow-y-auto border-t border-white/10 bg-night px-5 pb-10 pt-6 md:hidden ${isOpen ? "" : "hidden"}`}
        aria-label="Mobile"
      >
        <ul className="grid gap-1">
          {primaryNavItems.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className="block py-3 text-[2rem] font-light tracking-[-0.03em] text-white"
                onClick={close}
              >
                {item.label}
              </Link>
            </li>
          ))}
          {siteLocales
            .filter((locale) => locale !== "en")
            .map((locale) => (
              <li key={locale}>
                <Link
                  href={localePaths[locale]}
                  lang={locale}
                  hrefLang={locale}
                  className="block py-3 text-[2rem] font-light tracking-[-0.03em] text-white"
                  onClick={close}
                >
                  {localeNames[locale]}
                </Link>
              </li>
            ))}
        </ul>
        <Link href="/#contact" className="mt-8 inline-flex min-h-[48px] w-full items-center justify-center rounded-full bg-white text-base font-semibold text-night" onClick={close}>
          Contact
        </Link>
      </nav>
    </header>
  );
}
