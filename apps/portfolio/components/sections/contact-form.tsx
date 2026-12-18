"use client";

import { useEffect, useRef, useState } from "react";
import type { FormEvent, ReactNode } from "react";
import { AlertCircle, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { FormField } from "@/components/ui/form-field";
import { Input, Textarea } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { CONTACT_LIMITS, CONTACT_PURPOSES, contactPurpose, validateContact, validateField } from "@/lib/contact";
import type { ContactField, ContactInput } from "@/lib/contact";
import { EMAIL } from "@/lib/site";

type Status = "idle" | "sending" | "sent" | "error";
type Errors = Partial<Record<ContactField, string>>;

interface TurnstileApi {
  render: (el: HTMLElement, options: Record<string, unknown>) => string;
  reset: (widgetId: string) => void;
  remove: (widgetId: string) => void;
}
declare global {
  interface Window {
    turnstile?: TurnstileApi;
  }
}

const EMPTY_VALUES: ContactInput = { name: "", email: "", company: "", purpose: "", message: "" };

const TURNSTILE_SRC = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";

/** Loads Turnstile's script once per page. */
function loadTurnstile(): Promise<TurnstileApi> {
  if (window.turnstile) return Promise.resolve(window.turnstile);
  return new Promise((resolve, reject) => {
    let script = document.querySelector<HTMLScriptElement>(`script[src="${TURNSTILE_SRC}"]`);
    if (!script) {
      script = document.createElement("script");
      script.src = TURNSTILE_SRC;
      script.async = true;
      document.head.appendChild(script);
    }
    script.addEventListener("load", () => (window.turnstile ? resolve(window.turnstile) : reject()));
    script.addEventListener("error", () => reject());
  });
}

/** A status message: a small coloured icon in a plain, neutral box (the owner's rule for status UI). */
function StatusBox({ tone, title, children, boxRef }: { tone: "success" | "error"; title: string; children: ReactNode; boxRef: React.Ref<HTMLDivElement> }) {
  const Icon = tone === "success" ? CheckCircle2 : AlertCircle;
  return (
    <div
      ref={boxRef}
      tabIndex={-1}
      role={tone === "success" ? "status" : "alert"}
      className="focus-ring flex items-start gap-150 rounded-card border border-border-default bg-background-surface p-300"
    >
      <Icon aria-hidden="true" className={tone === "success" ? "mt-25 size-icon-md shrink-0 text-feedback-success" : "mt-25 size-icon-md shrink-0 text-feedback-error"} />
      <div className="min-w-0">
        <p className="text-body font-semibold text-text-primary">{title}</p>
        <div className="mt-25 text-body-sm text-text-secondary">{children}</div>
      </div>
    </div>
  );
}

/**
 * The Contact page form. Posts to /api/contact (functions/api/contact.ts), which emails the owner through
 * Resend. Rendered only when TURNSTILE_SITE_KEY is set in lib/site.ts.
 */
export function ContactForm({ siteKey }: { siteKey: string }) {
  const [values, setValues] = useState<ContactInput>(EMPTY_VALUES);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [sentName, setSentName] = useState("");
  const tokenRef = useRef("");
  const widgetRef = useRef<string | null>(null);
  const turnstileEl = useRef<HTMLDivElement>(null);
  const boxRef = useRef<HTMLDivElement>(null);
  const honeypotRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    let cancelled = false;
    loadTurnstile()
      .then((api) => {
        if (cancelled || !turnstileEl.current || widgetRef.current) return;
        widgetRef.current = api.render(turnstileEl.current, {
          sitekey: siteKey,
          appearance: "interaction-only",
          callback: (token: string) => (tokenRef.current = token),
          "expired-callback": () => (tokenRef.current = ""),
          "error-callback": () => (tokenRef.current = ""),
        });
      })
      .catch(() => {
        // Blocked (e.g. an ad blocker): the server refuses without a token and the error box offers the email.
      });
    return () => {
      cancelled = true;
      if (widgetRef.current && window.turnstile) window.turnstile.remove(widgetRef.current);
      widgetRef.current = null;
    };
  }, [siteKey]);

  // Move focus to the message that appears, so screen readers and keyboards land on it.
  useEffect(() => {
    if (status === "sent" || status === "error") boxRef.current?.focus();
  }, [status]);

  const update = (field: ContactField) => (e: { target: { value: string } }) => {
    const value = e.target.value;
    setValues((v) => ({ ...v, [field]: value }));
    // Starting a new message clears the last confirmation.
    if (status === "sent") setStatus("idle");
    if (errors[field]) setErrors((er) => ({ ...er, [field]: validateField(field, value) }));
  };
  const check = (field: ContactField) => () => setErrors((er) => ({ ...er, [field]: validateField(field, values[field]) }));

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "sending") return;
    const result = validateContact(values);
    setErrors(result.errors);
    if (Object.keys(result.errors).length) return;

    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...result.values, botcheck: honeypotRef.current?.value ?? "", token: tokenRef.current }),
      });
      const data = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string; fields?: Errors };
      if (res.ok && data.ok) {
        setSentName(result.values.name.split(/\s+/)[0]);
        setValues(EMPTY_VALUES);
        setStatus("sent");
        return;
      }
      if (data.error === "invalid" && data.fields && Object.keys(data.fields).length) {
        setErrors(data.fields);
        setStatus("idle");
        return;
      }
      setStatus("error");
    } catch {
      setStatus("error");
    } finally {
      tokenRef.current = "";
      if (widgetRef.current && window.turnstile) window.turnstile.reset(widgetRef.current);
    }
  }

  const sending = status === "sending";
  return (
    <form noValidate onSubmit={onSubmit} aria-labelledby="contact-form-heading" className="flex flex-col gap-250">
      <h2 id="contact-form-heading" className="font-display text-h3 font-semibold text-text-primary">
        Send a message
      </h2>
      <FormField label="Name" required error={errors.name}>
        {(p) => (
          <Input {...p} name="name" autoComplete="name" maxLength={CONTACT_LIMITS.name} value={values.name} onChange={update("name")} onBlur={check("name")} />
        )}
      </FormField>
      <FormField label="Email" required error={errors.email}>
        {(p) => (
          <Input {...p} type="email" name="email" autoComplete="email" maxLength={CONTACT_LIMITS.email} value={values.email} onChange={update("email")} onBlur={check("email")} />
        )}
      </FormField>
      <FormField label="Company or organization (optional)" error={errors.company}>
        {(p) => (
          <Input {...p} name="company" autoComplete="organization" maxLength={CONTACT_LIMITS.company} value={values.company} onChange={update("company")} onBlur={check("company")} />
        )}
      </FormField>
      {/* Validated on change and on submit, not on blur: opening the list moves focus away from the trigger. */}
      <FormField label="What's this about?" required error={errors.purpose}>
        {(p) => (
          <Select value={values.purpose} onValueChange={(value) => update("purpose")({ target: { value } })}>
            <SelectTrigger {...p}>
              <SelectValue placeholder="Choose one" />
            </SelectTrigger>
            <SelectContent>
              {CONTACT_PURPOSES.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        )}
      </FormField>
      <FormField label="Message" required hint={contactPurpose(values.purpose)?.hint} error={errors.message}>
        {(p) => (
          <Textarea {...p} name="message" rows={6} maxLength={CONTACT_LIMITS.message} value={values.message} onChange={update("message")} onBlur={check("message")} />
        )}
      </FormField>

      {/* A trap for bots that fill every input. Not rendered (`hidden`), and named so browser autofill doesn't
          recognise it; the server only uses it to fake success for a bot that also fails Turnstile. */}
      <div hidden>
        <label>
          Leave this empty
          <input ref={honeypotRef} type="text" name="botcheck" tabIndex={-1} autoComplete="off" defaultValue="" />
        </label>
      </div>

      <div ref={turnstileEl} />

      {status === "error" && (
        <StatusBox tone="error" title="Your message didn't send." boxRef={boxRef}>
          Try again, or email me at{" "}
          <a href={`mailto:${EMAIL}`} className="focus-ring rounded-inline text-text-link underline underline-offset-25">
            {EMAIL}
          </a>
          .
        </StatusBox>
      )}

      <div className="flex flex-col items-start gap-100">
        <Button type="submit" disabled={sending} aria-disabled={sending}>
          {sending ? "Sending…" : "Send message"}
        </Button>
        <p className="text-caption text-text-tertiary">Sent straight to my inbox. Your email is used only to reply.</p>
      </div>

      {/* The form stays after a send (cleared for a new message); the confirmation sits underneath it. */}
      {status === "sent" && (
        <StatusBox tone="success" title="Message sent" boxRef={boxRef}>
          Thanks, {sentName}. I usually reply within a couple of days.
        </StatusBox>
      )}
    </form>
  );
}
