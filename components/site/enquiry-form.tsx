"use client";

import { useSearchParams } from "next/navigation";
import { startTransition, useActionState, useEffect, useRef } from "react";
import { sendEnquiry, type EnquiryState } from "@/app/actions";
import type { Content } from "@/content/en";
import type { Lang } from "@/lib/routes";

type Props = {
  lang: Lang;
  t: Content["form"];
  names: Content["names"];
  /** Shown when a message can't be delivered. */
  contacts: { label: string; email: string }[];
  phones: string[];
  defaults?: { company?: string; type?: string };
};

const initial: EnquiryState = { status: "idle", invalid: [] };

/** Same form, with the company and enquiry type taken from the address. */
export function EnquiryFormFromUrl(props: Props) {
  const params = useSearchParams();
  const defaults = { company: params.get("company") ?? undefined, type: params.get("type") ?? undefined };
  return <EnquiryForm key={`${defaults.company}-${defaults.type}`} {...props} defaults={defaults} />;
}

export function EnquiryForm({ lang, t, names, contacts, phones, defaults }: Props) {
  const [state, action, pending] = useActionState(sendEnquiry, initial);
  const status = useRef<HTMLDivElement>(null);
  const form = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (state.status === "invalid") form.current?.querySelector<HTMLElement>("[aria-invalid=true]")?.focus();
    else if (state.status !== "idle") status.current?.focus();
  }, [state]);

  const known = <T extends object>(options: T, value: string | undefined, fallback: string) => (value && value in options ? value : fallback);
  const error = (field: "name" | "email" | "message") => (state.invalid.includes(field) ? t.errors[field] : null);
  const describe = (field: "name" | "email" | "message") => ({
    "aria-invalid": state.invalid.includes(field),
    "aria-describedby": [field === "message" && "message-hint", state.invalid.includes(field) && `${field}-error`].filter(Boolean).join(" ") || undefined,
  });
  const label = "mb-2 block font-semibold";
  const message = (field: "name" | "email" | "message") => error(field) && <p id={`${field}-error`} className="mt-2 text-destructive">{error(field)}</p>;

  if (state.status === "sent")
    return (
      <div ref={status} tabIndex={-1} role="status" className="border-t-4 border-gold bg-mist p-8 outline-none md:p-12">
        <h2 className="display-3">{t.success.title}</h2>
        <p className="mt-3">{t.success.text}</p>
      </div>
    );

  return (
    <form
      ref={form}
      action={action}
      noValidate
      onSubmit={(event) => {
        // Submitting this way keeps what the visitor typed if sending fails.
        event.preventDefault();
        const data = new FormData(event.currentTarget);
        startTransition(() => action(data));
      }}
    >
      <h2 className="display-3">{t.title}</h2>
      <p className="mt-2 text-slate">{t.required}</p>

      {state.status === "failed" && (
        <div ref={status} tabIndex={-1} role="alert" className="mt-6 border-s-4 border-destructive bg-mist p-6 outline-none">
          <p className="font-semibold">{t.failure.title}</p>
          <p className="mt-1">{t.failure.text}</p>
          <ul className="mt-3 space-y-1">
            {contacts.map((contact) => (
              <li key={contact.email}>{contact.label}: <a className="underline" href={`mailto:${contact.email}`}><bdi>{contact.email}</bdi></a></li>
            ))}
            {phones.map((phone) => <li key={phone}><a className="underline" href={`tel:${phone.replaceAll(" ", "")}`}><bdi dir="ltr">{phone}</bdi></a></li>)}
          </ul>
        </div>
      )}
      {state.status === "invalid" && <p role="alert" className="mt-6 font-semibold text-destructive">{t.errors.summary}</p>}

      <input type="hidden" name="lang" value={lang} />
      <div hidden><label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label></div>

      <div className="mt-8 grid gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className={label}>{t.name} *</label>
          <input id="name" name="name" autoComplete="name" required maxLength={120} className="field" {...describe("name")} />
          {message("name")}
        </div>
        <div>
          <label htmlFor="organization" className={label}>{t.organization}</label>
          <input id="organization" name="organization" autoComplete="organization" maxLength={160} className="field" />
        </div>
        <div>
          <label htmlFor="email" className={label}>{t.email} *</label>
          <input id="email" name="email" type="email" dir="ltr" autoComplete="email" required maxLength={200} className="field rtl:text-right" {...describe("email")} />
          {message("email")}
        </div>
        <div>
          <label htmlFor="phone" className={label}>{t.phone}</label>
          <input id="phone" name="phone" type="tel" dir="ltr" autoComplete="tel" maxLength={40} className="field rtl:text-right" />
        </div>
        <div>
          <label htmlFor="company" className={label}>{t.company} *</label>
          <select id="company" name="company" defaultValue={known(names, defaults?.company, "group")} className="field">
            {(["group", "motors", "trading", "bis", "rent"] as const).map((key) => <option key={key} value={key}>{names[key]}</option>)}
          </select>
        </div>
        <div>
          <label htmlFor="type" className={label}>{t.type} *</label>
          <select id="type" name="type" defaultValue={known(t.types, defaults?.type, "general")} className="field">
            {Object.entries(t.types).map(([key, text]) => <option key={key} value={key}>{text}</option>)}
          </select>
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="message" className={label}>{t.message} *</label>
          <p id="message-hint" className="mb-2 text-slate">{t.messageHint}</p>
          <textarea id="message" name="message" rows={6} required maxLength={5000} className="field" {...describe("message")} />
          {message("message")}
        </div>
      </div>
      <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
        <button type="submit" disabled={pending} className="btn btn-navy disabled:opacity-60">{pending ? t.sending : t.submit}</button>
        <p className="text-sm text-slate">{t.privacy}</p>
      </div>
    </form>
  );
}
