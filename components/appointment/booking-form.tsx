"use client";

import { useActionState } from "react";

import { SlotSelector } from "@/components/appointment/slot-selector";
import type { BookingCopy } from "@/content/booking-copy";
import type { AppointmentSlot, BookingFormState } from "@/types/appointment";

interface BookingFormProps {
  action: (state: BookingFormState, formData: FormData) => Promise<BookingFormState>;
  initialState: BookingFormState;
  slots: AppointmentSlot[];
  copy: BookingCopy;
}

const bookingAnchorId = "book-appointment";

const inputClass =
  "w-full rounded-[1rem] border border-line/80 bg-white px-4 py-3 text-base text-ink shadow-sm outline-none transition focus:border-accent/55 focus:ring-2 focus:ring-accent/25";

export function BookingForm({ action, initialState, slots, copy }: Readonly<BookingFormProps>) {
  const [state, formAction, isPending] = useActionState(action, initialState);
  const values = state.values;
  const hasSlots = slots.length > 0;

  if (!hasSlots && state.status === "idle") {
    return null;
  }

  const status = (
    <div id="booking-form-status" aria-live="polite">
      {state.status === "success" ? (
        <p role="status" className="rounded-[1rem] border border-line/80 bg-paper px-4 py-3 text-base leading-relaxed text-ink">
          {state.message}
        </p>
      ) : null}
      {state.status === "error" ? (
        <p role="alert" className="rounded-[1rem] border border-rose-400/40 bg-rose-500/10 px-4 py-3 text-base leading-relaxed text-ink">
          {state.message}
        </p>
      ) : null}
    </div>
  );

  const form = (
    <form action={formAction} className="max-w-3xl space-y-6" aria-describedby="booking-form-status">
      <p className="max-w-3xl text-base leading-relaxed text-ink/70">
        {copy.intro}
      </p>

      {status}

      <SlotSelector key={values.slotId} name="slotId" slots={slots} selectedSlotId={values.slotId || undefined} copy={copy} />

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="booking-name" className="mb-2 block text-sm font-medium text-ink">
            {copy.nameLabel}
          </label>
          <input
            id="booking-name"
            type="text"
            name="fullName"
            required
            minLength={2}
            autoComplete="name"
            defaultValue={values.fullName}
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="booking-email" className="mb-2 block text-sm font-medium text-ink">
            {copy.emailLabel}
          </label>
          <input
            id="booking-email"
            type="email"
            name="email"
            required
            autoComplete="email"
            defaultValue={values.email}
            className={inputClass}
          />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="booking-company" className="mb-2 block text-sm font-medium text-ink">
            {copy.companyLabel} <span className="font-normal text-ink/60">{copy.optional}</span>
          </label>
          <input
            id="booking-company"
            type="text"
            name="company"
            autoComplete="organization"
            defaultValue={values.company}
            className={inputClass}
          />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="booking-notes" className="mb-2 block text-sm font-medium text-ink">
            {copy.notesLabel} <span className="font-normal text-ink/60">{copy.optional}</span>
          </label>
          <textarea
            id="booking-notes"
            name="notes"
            rows={4}
            defaultValue={values.notes}
            className={`${inputClass} leading-relaxed`}
          />
        </div>
      </div>

      <button type="submit" disabled={isPending} aria-disabled={isPending} className="btn-pill disabled:cursor-wait disabled:opacity-60">
        {isPending ? copy.sending : copy.submit}
      </button>
    </form>
  );

  return (
    <section id={hasSlots ? bookingAnchorId : undefined} className="scroll-mt-24 pb-20 sm:pb-28">
      <div className="site-container">
        <div className="border-t border-line pt-12">
          <h3 className="text-lg font-semibold text-ink">{copy.heading}</h3>
          <div className="mt-6">{hasSlots ? form : status}</div>
        </div>
      </div>
    </section>
  );
}
