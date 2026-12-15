"use client";

import { useActionState, useState } from "react";
import { Loader2, CheckCircle2, AlertCircle } from "lucide-react";
import { sendMessage } from "@/app/contact/actions";
import {
  contactLimits,
  serviceOptions,
  validateContact,
  type ContactErrors,
  type ContactField,
  type ContactState,
  type ContactValues,
} from "@/lib/contact";
import { button } from "@/lib/ui";

const initial: ContactState = { status: "idle" };
const fields: ContactField[] = ["name", "email", "store", "service", "message"];

const inputClass =
  "block w-full rounded-2xl border border-control bg-surface px-4 py-3 text-body text-ink placeholder:text-[#6b717c] hover:border-ink focus:border-ink aria-[invalid=true]:border-2 aria-[invalid=true]:border-fail";

function Field({
  id,
  label,
  hint,
  optional,
  error,
  children,
}: {
  id: ContactField;
  label: string;
  hint?: string;
  optional?: boolean;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="block font-semibold text-ink">
        {label} <span className="font-normal text-ink-soft">{optional ? "(optional)" : "(required)"}</span>
      </label>
      {hint && (
        <p id={`${id}-hint`} className="mt-0.5 text-body text-ink-soft">
          {hint}
        </p>
      )}
      <div className="mt-2">{children}</div>
      {error && (
        <p id={`${id}-error`} className="mt-2 flex items-start gap-1.5 text-body font-semibold text-fail">
          <AlertCircle size={17} strokeWidth={2} aria-hidden className="mt-0.5 shrink-0" />
          {error}
        </p>
      )}
    </div>
  );
}

export function ContactForm() {
  const [state, action, pending] = useActionState(sendMessage, initial);
  const [clientErrors, setClientErrors] = useState<ContactErrors | null>(null);

  const errors = clientErrors ?? state.errors ?? {};
  const v = state.values;
  const props = (id: ContactField, { required = true, hint = false } = {}) => {
    const describedBy = [hint && `${id}-hint`, errors[id] && `${id}-error`].filter(Boolean).join(" ");
    return {
      id,
      name: id,
      required,
      "aria-invalid": errors[id] ? true : undefined,
      "aria-describedby": describedBy || undefined,
    };
  };

  if (state.status === "success") {
    return (
      <div role="status" className="rounded-[28px] border border-line bg-surface p-6 sm:p-10">
        <CheckCircle2 size={30} strokeWidth={1.75} aria-hidden className="text-pass" />
        <p className="mt-4 text-h3 font-semibold text-ink">Message sent</p>
        <p className="mt-1 text-ink-soft">{state.message}</p>
      </div>
    );
  }

  return (
    <form
      action={action}
      noValidate
      aria-label="Tell me about your store"
      className="space-y-6 rounded-[28px] border border-line bg-surface p-5 shadow-[6px_6px_0_var(--color-highlight)] sm:p-9 sm:shadow-[8px_8px_0_var(--color-highlight)]"
      onSubmit={(e) => {
        const f = new FormData(e.currentTarget);
        const values = Object.fromEntries(fields.map((k) => [k, String(f.get(k) ?? "")])) as ContactValues;
        const found = validateContact(values);
        if (Object.keys(found).length > 0) {
          e.preventDefault();
          setClientErrors(found);
          // Wait for the error text to render, then move focus to the first field that needs fixing.
          const form = e.currentTarget;
          requestAnimationFrame(() => form.querySelector<HTMLElement>("[aria-invalid=true]")?.focus());
        } else {
          setClientErrors(null);
        }
      }}
    >
      <div className="grid gap-6 sm:grid-cols-2">
        <Field id="name" label="Name" error={errors.name}>
          <input {...props("name")} defaultValue={v?.name} autoComplete="name" maxLength={contactLimits.name} className={inputClass} />
        </Field>
        <Field id="email" label="Email" error={errors.email}>
          <input {...props("email")} defaultValue={v?.email} type="email" autoComplete="email" spellCheck={false} className={inputClass} />
        </Field>
      </div>
      <Field id="store" label="Your store's web address" optional error={errors.store}>
        <input
          {...props("store", { required: false })}
          defaultValue={v?.store}
          type="text"
          inputMode="url"
          autoComplete="url"
          spellCheck={false}
          maxLength={contactLimits.store}
          className={inputClass}
          placeholder="yourstore.com"
        />
      </Field>
      <Field id="service" label="What do you need?" optional error={errors.service}>
        <select {...props("service", { required: false })} defaultValue={v?.service ?? ""} className={`${inputClass} appearance-auto`}>
          {serviceOptions.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
      </Field>
      <Field
        id="message"
        label="Message"
        hint="What your store is built with, and anything customers have had trouble with."
        error={errors.message}
      >
        <textarea {...props("message", { hint: true })} defaultValue={v?.message} rows={6} maxLength={contactLimits.message} className={`${inputClass} resize-y`} />
      </Field>

      {/* honeypot */}
      <div hidden>
        <label>
          Website
          <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      {(state.status === "error" || state.status === "unavailable") && !clientErrors && (
        <p role="alert" className="flex items-start gap-2.5 rounded-2xl border border-fail/40 bg-fail-wash px-4 py-3 text-ink">
          <AlertCircle size={18} strokeWidth={2} aria-hidden className="mt-1 shrink-0 text-fail" />
          {state.message}
        </p>
      )}

      <button type="submit" disabled={pending} className={`${button.primary} disabled:opacity-70`}>
        {pending && <Loader2 size={17} aria-hidden className="animate-spin" />}
        {pending ? "Sending" : "Send message"}
      </button>
    </form>
  );
}
