"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { FormEvent, ReactNode } from "react";
import { AlertCircle, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { FormField } from "@/components/ui/form-field";
import { Input, Textarea } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { CONTACT_LIMITS, CONTACT_PURPOSES, contactPurpose, validateContact, validateField } from "@/lib/contact";
import type { ContactField, ContactInput } from "@/lib/contact";
import { EMAIL } from "@/lib/site";
import { createTurnstileController, loadTurnstile } from "@/lib/turnstile";
import type { TurnstileApi, TurnstileController, TurnstileState, TurnstileTheme } from "@/lib/turnstile";

type Status = "idle" | "sending" | "sent" | "error";
type ErrorKind = "send" | "verification" | "blocked";
type Errors = Partial<Record<ContactField, string>>;

declare global {
  interface Window {
    turnstile?: TurnstileApi;
  }
}

const EMPTY_VALUES: ContactInput = { name: "", email: "", company: "", purpose: "", message: "" };

function currentTheme(): TurnstileTheme {
  if (typeof document === "undefined") return "light";
  return document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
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
  const [errorKind, setErrorKind] = useState<ErrorKind>("send");
  const [interactivePrompt, setInteractivePrompt] = useState(false);
  const [sentName, setSentName] = useState("");

  const controllerRef = useRef<TurnstileController | null>(null);
  const apiRef = useRef<TurnstileApi | null>(null);
  const turnstileEl = useRef<HTMLDivElement>(null);
  const boxRef = useRef<HTMLDivElement>(null);
  const honeypotRef = useRef<HTMLInputElement>(null);
  const sendingRef = useRef(false);
  const submittingRef = useRef(false);
  const pendingSubmitRef = useRef<ContactInput | null>(null);

  const sendWithToken = useCallback(
    async (contactValues: ContactInput, token: string) => {
      if (sendingRef.current) return;
      sendingRef.current = true;
      setStatus("sending");
      setInteractivePrompt(false);

      let tokenConsumed = true;
      let promoteVisible = false;
      try {
        const res = await fetch("/api/contact", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ ...contactValues, botcheck: honeypotRef.current?.value ?? "", token }),
        });
        const data = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string; fields?: Errors };
        if (res.ok && data.ok) {
          setSentName(contactValues.name.split(/\s+/)[0]);
          setValues(EMPTY_VALUES);
          setStatus("sent");
          return;
        }
        if (data.error === "invalid" && data.fields && Object.keys(data.fields).length) {
          tokenConsumed = false;
          setErrors(data.fields);
          setStatus("idle");
          return;
        }
        if (data.error === "config") {
          tokenConsumed = false;
          setErrorKind("send");
          setStatus("error");
          return;
        }
        if (data.error === "verification") {
          promoteVisible = true;
          setErrorKind("verification");
          setStatus("error");
          return;
        }
        setErrorKind("send");
        setStatus("error");
      } catch {
        setErrorKind("send");
        setStatus("error");
      } finally {
        sendingRef.current = false;
        const ctrl = controllerRef.current;
        if (promoteVisible && ctrl && turnstileEl.current && apiRef.current) {
          // Show the widget explicitly on retry so visitors can see or complete any interactive check.
          ctrl.retryVisible(turnstileEl.current, apiRef.current, { siteKey, theme: currentTheme() });
        } else if (tokenConsumed && ctrl) {
          ctrl.consumeAndReset();
        }
      }
    },
    [siteKey],
  );

  useEffect(() => {
    let cancelled = false;
    const controller = createTurnstileController({
      onStateChange: (nextState: TurnstileState) => {
        if (cancelled) return;
        if (nextState === "ready") setInteractivePrompt(false);
      },
      onToken: (token: string) => {
        if (cancelled) return;
        setInteractivePrompt(false);
        setStatus((current) => (current === "error" ? "idle" : current));
        const pending = pendingSubmitRef.current;
        if (pending) {
          pendingSubmitRef.current = null;
          void sendWithToken(pending, token);
        }
      },
    });
    controllerRef.current = controller;

    loadTurnstile()
      .then((api) => {
        if (cancelled || !turnstileEl.current) return;
        apiRef.current = api;
        controller.mount(turnstileEl.current, api, {
          siteKey,
          theme: currentTheme(),
          appearance: "interaction-only",
        });
      })
      .catch(() => {
        // Blocked (e.g. an ad blocker) or offline: retry once on submit, then show a clear recovery message.
      });

    return () => {
      cancelled = true;
      pendingSubmitRef.current = null;
      controller.destroy();
      controllerRef.current = null;
      apiRef.current = null;
    };
  }, [siteKey, sendWithToken]);

  // Move focus to the message that appears, so screen readers and keyboards land on it.
  useEffect(() => {
    if (status === "sent" || status === "error") boxRef.current?.focus();
  }, [status]);

  const update = (field: ContactField) => (e: { target: { value: string } }) => {
    const value = e.target.value;
    pendingSubmitRef.current = null;
    setValues((v) => ({ ...v, [field]: value }));
    // Starting a new message clears the last confirmation.
    if (status === "sent") setStatus("idle");
    if (errors[field]) setErrors((er) => ({ ...er, [field]: validateField(field, value) }));
  };
  const check = (field: ContactField) => () => setErrors((er) => ({ ...er, [field]: validateField(field, values[field]) }));

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (submittingRef.current || sendingRef.current || status === "sending") return;
    const result = validateContact(values);
    setErrors(result.errors);
    if (Object.keys(result.errors).length) return;

    const ctrl = controllerRef.current;
    if (!ctrl || !turnstileEl.current) {
      setErrorKind("blocked");
      setStatus("error");
      return;
    }

    submittingRef.current = true;
    setInteractivePrompt(false);
    setStatus("sending");

    try {
      // If the Turnstile script didn't load earlier (transient offline or paused blocker), retry loading now.
      if (!ctrl.isMounted()) {
        try {
          const api = await loadTurnstile();
          if (controllerRef.current !== ctrl || !turnstileEl.current) return;
          apiRef.current = api;
          ctrl.mount(turnstileEl.current, api, {
            siteKey,
            theme: currentTheme(),
            appearance: "always",
          });
        } catch {
          setErrorKind("blocked");
          setStatus("error");
          return;
        }
      } else if (ctrl.getState() === "error" && apiRef.current) {
        // A previous invisible check failed before submit: re-render visibly once and wait for a fresh token.
        ctrl.retryVisible(turnstileEl.current, apiRef.current, { siteKey, theme: currentTheme() });
      }

      const tokenResult = await ctrl.getToken();
      if (controllerRef.current !== ctrl) return;

      if (tokenResult.ok) {
        await sendWithToken(result.values, tokenResult.token);
        return;
      }

      if (tokenResult.reason === "interactive") {
        // Keep the visible Turnstile check intact (do not reset it) and auto-send once the visitor completes it.
        pendingSubmitRef.current = result.values;
        setInteractivePrompt(true);
        setStatus("idle");
        return;
      }

      if (tokenResult.reason === "unmounted") return;

      // The invisible check errored or timed out: surface the widget visibly so the visitor can see or retry it.
      if (turnstileEl.current && apiRef.current && ctrl.getAppearance() !== "always") {
        ctrl.retryVisible(turnstileEl.current, apiRef.current, { siteKey, theme: currentTheme() });
      }
      setErrorKind("verification");
      setStatus("error");
    } finally {
      submittingRef.current = false;
    }
  }

  const sending = status === "sending";
  const errorTitle =
    errorKind === "blocked"
      ? "The spam check couldn't load."
      : errorKind === "verification"
        ? "The spam check didn't finish."
        : "Your message didn't send.";
  const errorLead =
    errorKind === "blocked"
      ? "Pause any script blocker on this page and try again, or email me at"
      : errorKind === "verification"
        ? "Complete the check above and try again, or email me at"
        : "Try again, or email me at";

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

      {interactivePrompt && (
        <p role="status" className="text-body-sm text-text-secondary">
          Complete the check above to send your message.
        </p>
      )}

      {status === "error" && (
        <StatusBox tone="error" title={errorTitle} boxRef={boxRef}>
          {errorLead}{" "}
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
