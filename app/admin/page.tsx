import type { Route } from "next";
import Link from "next/link";

import { getAllAppointments, getAllAppointmentSlots } from "@/lib/appointments";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import { readSignInError } from "@/lib/admin-paths";
import { getAllBlogPostsAdmin } from "@/lib/blog-posts";
import { readSearchParam } from "@/lib/search-params";
import { formatSlotTime } from "@/lib/slot-time";
import { AdminGate } from "@/app/admin/_components/admin-gate";
import { AdminIcon } from "@/app/admin/_components/admin-icon";
import type { AdminIconName } from "@/app/admin/_components/admin-icon";
import { AdminPageHeader } from "@/app/admin/_components/admin-page-header";
import { AdminBadge, AdminListPanel } from "@/app/admin/_components/admin-panels";
import { APPOINTMENT_STATUS_LABEL, APPOINTMENT_STATUS_TONE } from "@/app/admin/_components/appointment-status";
import {
  adminPrimaryButtonClass,
  adminSecondaryButtonClass,
  adminSmallButtonClass
} from "@/app/admin/_components/form-classes";
import { APPOINTMENT_STATUSES } from "@/types/appointment";

interface StatTile {
  label: string;
  value: number;
  hint: string;
  href: Route;
  icon: AdminIconName;
  highlight?: boolean;
}

interface Publishable {
  isPublished: boolean;
}

function countDrafts(items: readonly Publishable[]): number {
  return items.filter((item) => !item.isPublished).length;
}

function draftHint(items: readonly Publishable[]): string {
  const drafts = countDrafts(items);
  return drafts > 0 ? `${drafts} taslak` : "Hepsi yayında";
}

interface AdminPageProps {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}

export default async function AdminPage({ searchParams }: Readonly<AdminPageProps>) {
  const hasAccess = await isAdminAuthenticated();

  if (!hasAccess) {
    const errorMessage = readSignInError(readSearchParam((await searchParams).error));
    return <AdminGate redirectTo="/admin" submitLabel="Giriş yap" errorMessage={errorMessage} />;
  }

  const [slotsResult, appointmentsResult, blogResult] =
    await Promise.all([
      getAllAppointmentSlots(),
      getAllAppointments(),
      getAllBlogPostsAdmin()
    ]);

  const now = new Date();
  const appointments = appointmentsResult.appointments;
  const futureSlots = slotsResult.slots.filter((slot) => new Date(slot.startsAt) > now);
  const openSlots = futureSlots.filter((slot) => slot.isPublic && !slot.isBooked);
  const statusCounts = APPOINTMENT_STATUSES.map((status) => ({
    status,
    count: appointments.filter((appointment) => appointment.status === status).length
  }));
  const pendingCount = statusCounts.find((entry) => entry.status === "pending")?.count ?? 0;
  const recentAppointments = appointments.slice(0, 6);
  const nextSlots = futureSlots.slice(0, 6);

  const tiles: StatTile[] = [
    {
      label: "Bekleyen talepler",
      value: pendingCount,
      hint: "Karar bekliyor",
      href: "/admin/appointments?filter=pending" as Route,
      icon: "inbox",
      highlight: pendingCount > 0
    },
    {
      label: "Açık randevu saatleri",
      value: openSlots.length,
      hint: `Toplam ${futureSlots.length} ileri tarihli`,
      href: "/admin/slots",
      icon: "calendar"
    },
    {
      label: "Blog yazıları",
      value: blogResult.items.length,
      hint: draftHint(blogResult.items),
      href: "/admin/blog",
      icon: "pen"
    }
  ];

  return (
    <>
      <AdminPageHeader
        eyebrow="Genel bakış"
        title="Pano"
        description={`Toplam ${appointments.length} randevu talebi, ${pendingCount} tanesi karar bekliyor.`}
      >
        <Link href="/admin/appointments" className={adminSecondaryButtonClass}>
          Taleplere bak
        </Link>
        <Link href={"/admin/slots#new-slot" as Route} className={adminPrimaryButtonClass}>
          <AdminIcon name="plus" size={16} />
          Yeni randevu saati
        </Link>
      </AdminPageHeader>

      <section className="grid grid-cols-2 gap-3 md:grid-cols-3">
        {tiles.map((tile) => (
          <Link
            key={tile.label}
            href={tile.href}
            className={`group rounded-xl border bg-mist px-4 py-4 shadow-sm transition hover:border-accent/40 ${
              tile.highlight ? "border-amber-500/50" : "border-line/80"
            }`}
          >
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-semibold text-ink/55">{tile.label}</span>
              <AdminIcon
                name={tile.icon}
                size={16}
                className="text-ink/35 transition group-hover:text-accent"
              />
            </div>
            <p className="mt-2 text-3xl font-semibold tracking-tight text-ink">{tile.value}</p>
            <p className="mt-1 truncate text-xs text-ink/50">{tile.hint}</p>
          </Link>
        ))}
      </section>

      <section className="rounded-xl border border-line/80 bg-mist px-5 py-4 shadow-sm">
        <div className="flex items-center justify-between gap-3">
          <h2 className="text-sm font-semibold text-ink">Taleplerin durumu</h2>
          <span className="text-xs text-ink/50">toplam {appointments.length}</span>
        </div>
        <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
          {statusCounts.map((entry) => (
            <Link
              key={entry.status}
              href={`/admin/appointments?filter=${entry.status}` as Route}
              className="flex items-center justify-between gap-2 rounded-lg border border-line/70 px-3 py-2.5 transition hover:border-accent/40"
            >
              <AdminBadge tone={APPOINTMENT_STATUS_TONE[entry.status]}>{APPOINTMENT_STATUS_LABEL[entry.status]}</AdminBadge>
              <span className="text-lg font-semibold text-ink">{entry.count}</span>
            </Link>
          ))}
        </div>
      </section>

      <div className="grid gap-6 xl:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
        <AdminListPanel
          title="Son talepler"
          count={recentAppointments.length}
          emptyMessage="Henüz randevu talebi gelmedi."
          actions={
            <Link href="/admin/appointments" className={adminSmallButtonClass}>
              Tümünü gör
            </Link>
          }
        >
          {recentAppointments.map((appointment) => (
            <li key={appointment.id} className="flex items-center justify-between gap-4 px-5 py-3">
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-ink">{appointment.fullName}</p>
                <p className="truncate text-xs text-ink/55">
                  {appointment.email}
                  {appointment.company ? ` · ${appointment.company}` : ""}
                </p>
                {appointment.slot ? (
                  <p className="mt-0.5 truncate text-xs text-ink/45">
                    {formatSlotTime(
                      appointment.slot.startsAt,
                      appointment.slot.endsAt,
                      appointment.slot.timezone
                    )}
                  </p>
                ) : null}
              </div>
              <AdminBadge tone={APPOINTMENT_STATUS_TONE[appointment.status]}>
                {APPOINTMENT_STATUS_LABEL[appointment.status]}
              </AdminBadge>
            </li>
          ))}
        </AdminListPanel>

        <AdminListPanel
          title="Yaklaşan randevu saatleri"
          count={nextSlots.length}
          emptyMessage="İleri tarihli randevu saati yok."
          actions={
            <Link href="/admin/slots" className={adminSmallButtonClass}>
              Yönet
            </Link>
          }
        >
          {nextSlots.map((slot) => (
            <li key={slot.id} className="flex items-center justify-between gap-4 px-5 py-3">
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-ink">{slot.title}</p>
                <p className="truncate text-xs text-ink/55">
                  {formatSlotTime(slot.startsAt, slot.endsAt, slot.timezone)}
                </p>
              </div>
              <AdminBadge tone={slot.isBooked ? "info" : slot.isPublic ? "success" : "neutral"}>
                {slot.isBooked ? "Dolu" : slot.isPublic ? "Açık" : "Gizli"}
              </AdminBadge>
            </li>
          ))}
        </AdminListPanel>
      </div>
    </>
  );
}
