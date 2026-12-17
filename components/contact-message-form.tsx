"use client";

import { useActionState } from "react";

import type { ContactFormCopy, ContactFormState } from "@/types/contact";

interface ContactMessageFormProps {
  action: (state: ContactFormState, formData: FormData) => Promise<ContactFormState>;
  initialState: ContactFormState;
  fallbackEmail?: string;
  copy: ContactFormCopy;
}

const inputClass =
  "w-full rounded-[1rem] border border-line/80 bg-white px-4 py-3 text-base text-ink shadow-sm outline-none transition focus:border-accent/55 focus:ring-2 focus:ring-accent/25";

export function ContactMessageForm({ action, initialState, fallbackEmail, copy }: Readonly<ContactMessageFormProps>) {
  const [state, formAction, isPending] = useActionState(action, initialState);
  const values = state.values;

  return (
    <form action={formAction} className="space-y-5" aria-describedby="contact-form-status">
      <input type="hidden" name="submissionId" value={state.submissionId} />
      <div className="hidden" aria-hidden="true">
        <label htmlFor="contact-website">Website</label>
        <input id="contact-website" type="text" name="website" tabIndex={-1} autoComplete="off" />
      </div>

      <div id="contact-form-status" aria-live="polite">
        {state.status === "success" ? (
          <p role="status" className="rounded-[1rem] border border-line/80 bg-paper px-4 py-3 text-base leading-relaxed text-ink">
            {state.message}
          </p>
        ) : null}
        {state.status === "error" ? (
          <div role="alert" className="rounded-[1rem] border border-rose-400/40 bg-rose-500/10 px-4 py-3 text-base leading-relaxed text-ink">
            <p>{state.message}</p>
            {fallbackEmail ? (
              <p className="mt-1 text-sm text-ink/70">
                {copy.email}:{" "}
                <a href={`mailto:${fallbackEmail}`} className="font-medium underline underline-offset-2">
                  {fallbackEmail}
                </a>
              </p>
            ) : null}
          </div>
        ) : null}
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-name" className="mb-2 block text-sm font-medium text-ink">
            {copy.name}
          </label>
          <input
            id="contact-name"
            type="text"
            name="fullName"
            required
            minLength={2}
            maxLength={120}
            autoComplete="name"
            defaultValue={values.fullName}
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="contact-email" className="mb-2 block text-sm font-medium text-ink">
            {copy.email}
          </label>
          <input
            id="contact-email"
            type="email"
            name="email"
            required
            maxLength={200}
            autoComplete="email"
            defaultValue={values.email}
            className={inputClass}
          />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="contact-message" className="mb-2 block text-sm font-medium text-ink">
            {copy.message}
          </label>
          <textarea
            id="contact-message"
            name="message"
            required
            minLength={10}
            maxLength={4000}
            rows={5}
            defaultValue={values.message}
            className={`${inputClass} leading-relaxed`}
          />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="contact-times" className="mb-2 block text-sm font-medium text-ink">
            {copy.preferredTimes} <span className="font-normal text-ink/60">{copy.optional}</span>
          </label>
          <input
            id="contact-times"
            type="text"
            name="preferredTimes"
            maxLength={300}
            aria-describedby="contact-times-hint"
            placeholder={copy.preferredTimesPlaceholder}
            defaultValue={values.preferredTimes}
            className={inputClass}
          />
          <p id="contact-times-hint" className="mt-2 text-sm text-ink/60">
            {copy.preferredTimesHint}
          </p>
        </div>
      </div>

      <button type="submit" disabled={isPending} aria-disabled={isPending} className="btn-pill disabled:cursor-wait disabled:opacity-60">
        {isPending ? copy.submitting : copy.submit}
      </button>
    </form>
  );
}
