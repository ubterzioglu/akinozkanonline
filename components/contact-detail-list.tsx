import { ContactIcon, getCommunicationItems } from "@/components/contact-icon-links";
import type { ContactItem } from "@/types/site";

interface ContactDetailListProps {
  items: readonly ContactItem[];
  newTabHint?: string;
  className?: string;
}

export function ContactDetailList({
  items,
  newTabHint = "opens in a new tab",
  className = ""
}: Readonly<ContactDetailListProps>) {
  return (
    <ul className={`grid auto-rows-fr divide-y divide-line border-y border-line ${className}`}>
      {getCommunicationItems(items).map((item) => {
        const opensNewTab = !item.href.startsWith("mailto:") && !item.href.startsWith("tel:");

        return (
          <li key={item.label} className="flex">
            <a
              href={item.href}
              target={opensNewTab ? "_blank" : undefined}
              rel={opensNewTab ? "noopener noreferrer" : undefined}
              className="group flex min-h-[4.25rem] w-full items-center gap-4 py-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink/40"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-line text-ink transition group-hover:border-ink/40">
                <ContactIcon label={item.label} />
              </span>
              <span className="min-w-0">
                <span className="block text-sm text-ink/70">{item.label}</span>
                <span className="block break-words text-base font-medium text-ink underline decoration-transparent underline-offset-4 transition group-hover:decoration-ink/50">
                  {item.value}
                </span>
                {opensNewTab ? <span className="sr-only"> ({newTabHint})</span> : null}
              </span>
            </a>
          </li>
        );
      })}
    </ul>
  );
}
