import type { ReactNode } from "react";

import { isAdminAuthenticated } from "@/lib/admin-auth";
import { AdminShell } from "@/app/admin/_components/admin-shell";
import { HtmlLang } from "@/components/html-lang";

export const dynamic = "force-dynamic";

export default async function AdminLayout({ children }: Readonly<{ children: ReactNode }>) {
  const isSignedIn = await isAdminAuthenticated();

  return (
    <div className="admin-dark min-h-screen bg-paper text-ink">
      <HtmlLang lang="tr" />
      {isSignedIn ? <AdminShell>{children}</AdminShell> : children}
    </div>
  );
}
