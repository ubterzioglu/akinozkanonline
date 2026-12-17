import type { Route } from "next";

import type { AdminIconName } from "@/app/admin/_components/admin-icon";

export interface AdminSection {
  href: Route;
  label: string;
  icon: AdminIconName;
}

export const ADMIN_SECTIONS: readonly AdminSection[] = [
  { href: "/admin", label: "Overview", icon: "overview" },
  { href: "/admin/pages", label: "Pages", icon: "boards" },
  { href: "/admin/appointments", label: "Appointments", icon: "inbox" },
  { href: "/admin/slots", label: "Slots", icon: "calendar" },
  { href: "/admin/blog", label: "Blog", icon: "pen" }
];
