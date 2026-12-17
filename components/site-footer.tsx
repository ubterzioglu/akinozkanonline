import Link from "next/link";

import { contactItems } from "@/content/profile";
import { footerColumns, siteMeta } from "@/content/site";

const SOCIAL_LABELS = ["LinkedIn"] as const;

export function SiteFooter() {
  const socials = contactItems.filter((item) =>
    (SOCIAL_LABELS as readonly string[]).includes(item.label)
  );

  return (
    <footer className="band-dark">
      <div className="site-container grid grid-cols-2 gap-12 border-t border-white/10 pb-12 pt-16 sm:grid-cols-4">
        <nav aria-label="Social">
          <p className="text-sm font-semibold text-white">Social</p>
          <ul className="mt-5 grid gap-3 text-[0.95rem] text-white/55">
            {socials.map((item) => (
              <li key={item.label}>
                <a href={item.href} target="_blank" rel="noopener noreferrer" className="transition hover:text-white">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {footerColumns.map((column) => (
          <nav key={column.title} aria-label={column.title}>
            <p className="text-sm font-semibold text-white">{column.title}</p>
            <ul className="mt-5 grid gap-3 text-[0.95rem] text-white/55">
              {column.links.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="transition hover:text-white">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>

      <div className="site-container flex flex-col gap-3 border-t border-white/10 py-8 text-sm text-white/60 lg:flex-row lg:items-baseline lg:justify-between">
        <p>
          <span className="text-base font-semibold tracking-[-0.04em] text-white">{siteMeta.name}</span>
          <span className="ml-3">
            {siteMeta.role} in {siteMeta.location}.
          </span>
        </p>
        <p className="flex flex-col gap-1 sm:flex-row sm:gap-4">
          <span>© 2026 {siteMeta.fullName}. All rights reserved.</span>
        </p>
      </div>

      <p
        aria-hidden="true"
        className="select-none overflow-hidden whitespace-nowrap text-center text-[clamp(3rem,13vw,11rem)] font-semibold leading-[0.78] tracking-[-0.07em] text-white/[0.06]"
      >
        {siteMeta.name}
      </p>
    </footer>
  );
}
