import type { ReactNode } from "react";

import { adminSignOutAction } from "@/app/admin/_actions";
import { AdminIcon } from "@/app/admin/_components/admin-icon";
import { AdminMobileMenu, AdminNav } from "@/app/admin/_components/admin-nav";

function Brand() {
  return (
    <a href="/admin" className="flex items-center gap-2.5">
      <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-ink text-xs font-bold tracking-wide text-paper">
        AÖ
      </span>
      <span className="leading-tight">
        <span className="block text-sm font-semibold text-ink">Akın Özkan</span>
        <span className="block text-[11px] text-ink/50">Yönetim paneli</span>
      </span>
    </a>
  );
}

function SignOutButton() {
  return (
    <form action={adminSignOutAction}>
      <button
        type="submit"
        className="flex min-h-[40px] w-full items-center gap-3 rounded-lg px-3 py-2 text-sm font-semibold text-ink/70 transition hover:bg-rose-500/10 hover:text-rose-300"
      >
        <AdminIcon name="logout" className="text-ink/45" />
        Çıkış yap
      </button>
    </form>
  );
}

function NavigationBody() {
  return (
    <div className="flex flex-col gap-4">
      <div>
        <p className="px-3 pb-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-ink/40">
          Menü
        </p>
        <AdminNav />
      </div>
      <div>
        <p className="px-3 pb-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-ink/40">
          Site
        </p>
        <a
          href="/"
          target="_blank"
          rel="noopener noreferrer"
          className="flex min-h-[40px] items-center gap-3 rounded-lg px-3 py-2 text-sm font-semibold text-ink/70 transition hover:bg-paper hover:text-ink"
        >
          <AdminIcon name="external" className="text-ink/45" />
          Siteyi aç
        </a>
      </div>
    </div>
  );
}

interface AdminShellProps {
  children: ReactNode;
}

export function AdminShell({ children }: Readonly<AdminShellProps>) {
  return (
    <div className="min-h-screen bg-paper lg:grid lg:grid-cols-[15.5rem_minmax(0,1fr)]">
      <aside className="hidden border-r border-line/80 bg-mist lg:sticky lg:top-0 lg:flex lg:h-screen lg:flex-col">
        <div className="border-b border-line/70 px-5 py-4">
          <Brand />
        </div>
        <div className="flex-1 overflow-y-auto px-3 py-5">
          <NavigationBody />
        </div>
        <div className="border-t border-line/70 px-3 py-3">
          <SignOutButton />
        </div>
      </aside>

      <header className="sticky top-0 z-30 flex items-center justify-between gap-3 border-b border-line/80 bg-mist/95 px-4 py-2.5 backdrop-blur lg:hidden">
        <Brand />
        <AdminMobileMenu>
          <NavigationBody />
          <div className="mt-4 border-t border-line/70 pt-3">
            <SignOutButton />
          </div>
        </AdminMobileMenu>
      </header>

      <main id="main-content" className="min-w-0 px-4 py-6 sm:px-6 lg:px-10 lg:py-8">
        <div className="mx-auto flex max-w-6xl flex-col gap-6">{children}</div>
      </main>
    </div>
  );
}
