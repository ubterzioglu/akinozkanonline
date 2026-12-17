import type { Route } from "next";

import type { AdminIconName } from "@/app/admin/_components/admin-icon";

export interface AdminSection {
  href: Route;
  label: string;
  icon: AdminIconName;
}

export const ADMIN_SECTIONS: readonly AdminSection[] = [
  { href: "/admin", label: "Genel bakış", icon: "overview" },
  { href: "/admin/pages", label: "Sayfa metinleri", icon: "boards" },
  { href: "/admin/appointments", label: "Randevu talepleri", icon: "inbox" },
  { href: "/admin/slots", label: "Randevu saatleri", icon: "calendar" },
  { href: "/admin/blog", label: "Blog", icon: "pen" },
  { href: "/admin/help", label: "Kullanım kılavuzu", icon: "news" }
];
