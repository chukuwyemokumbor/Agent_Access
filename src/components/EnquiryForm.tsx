"use client";

import { useActionState } from "react";
import { sendEnquiry } from "@/app/actions/enquiry";
import { INTERESTS, type EnquiryState } from "@/lib/enquiry";
import { AREAS } from "@/data/options";
import { whatsappLink } from "@/data/site";

const initial: EnquiryState = { status: "idle" };

export function EnquiryForm() {
  const [state, action, pending] = useActionState(sendEnquiry, initial);
  const v = state.values;
  const err = state.errors ?? {};

  if (state.status === "success") {
    return (
      <div className="form-success" role="status">
        <span className="form-success__icon" aria-hidden="true">
          ✓
        </span>
        <p className="form-success__title">Enquiry sent</p>
        <p>{state.message}</p>
        <a className="btn btn--whatsapp" href={whatsappLink()} target="_blank" rel="noreferrer">
          Can&apos;t wait? Chat on WhatsApp
        </a>
      </div>
    );
  }

  // Inputs are uncontrolled; the key resets them to the echoed values after a failed submit.
  return (
    <form action={action} className="enquiry-form" noValidate key={JSON.stringify(v ?? {})}>
      {state.status === "error" && (
        <p className="form-error" role="alert">
          {state.message}
        </p>
      )}
      <div className="form-grid">
        <Field label="Your name" name="name" error={err.name}>
          <input
            id="name"
            name="name"
            autoComplete="name"
            defaultValue={v?.name}
            required
            aria-invalid={!!err.name}
            aria-describedby={err.name ? "name-error" : undefined}
          />
        </Field>
        <Field label="Phone number" name="phone" error={err.phone}>
          <input
            id="phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            inputMode="tel"
            placeholder="0803 123 4567"
            defaultValue={v?.phone}
            required
            aria-invalid={!!err.phone}
            aria-describedby={err.phone ? "phone-error" : undefined}
          />
        </Field>
        <Field label="Email (optional)" name="email" error={err.email}>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            defaultValue={v?.email}
            aria-invalid={!!err.email}
            aria-describedby={err.email ? "email-error" : undefined}
          />
        </Field>
        <Field label="I need help with" name="interest" error={err.interest}>
          <select id="interest" name="interest" defaultValue={v?.interest ?? "Renting"} aria-invalid={!!err.interest}>
            {INTERESTS.map((i) => (
              <option key={i}>{i}</option>
            ))}
          </select>
        </Field>
        <Field label="Preferred area" name="area" error={err.area}>
          <select id="area" name="area" defaultValue={v?.area ?? ""} aria-invalid={!!err.area}>
            <option value="">Anywhere in Benin City</option>
            {AREAS.map((a) => (
              <option key={a}>{a}</option>
            ))}
          </select>
        </Field>
        <Field label="Message (optional)" name="message" error={err.message} wide>
          <textarea
            id="message"
            name="message"
            rows={4}
            placeholder="Budget, number of rooms, when you want to move…"
            defaultValue={v?.message}
            aria-invalid={!!err.message}
          />
        </Field>
      </div>
      {/* Honeypot for spam bots: hidden from people and screen readers. */}
      <input type="text" name="company" tabIndex={-1} autoComplete="off" className="honeypot" aria-hidden="true" />
      <button type="submit" className="btn btn--primary enquiry-form__submit" disabled={pending}>
        {pending ? "Sending…" : "Send enquiry"}
      </button>
    </form>
  );
}

function Field({
  label,
  name,
  error,
  wide,
  children,
}: {
  label: string;
  name: string;
  error?: string;
  wide?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div className={wide ? "field field--wide" : "field"}>
      <label htmlFor={name}>{label}</label>
      {children}
      {error && (
        <p id={`${name}-error`} className="field__error">
          {error}
        </p>
      )}
    </div>
  );
}
