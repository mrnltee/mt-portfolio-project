# Contact Form Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** A Contact page form whose messages reach the owner's Gmail through a Cloudflare Pages Function and Resend.

**Architecture:** A dependency-free validation module (`apps/portfolio/lib/contact.ts`) is shared by the browser form and
the Pages Function (`functions/api/contact.ts`, repo root, because Pages builds from the monorepo root). The function
re-validates, verifies a Turnstile token, then calls Resend's REST API with `fetch`. The form is a client component shown
only when `TURNSTILE_SITE_KEY` is set in `lib/site.ts`.

**Tech Stack:** Next 16 static export, React 19, Tailwind with `@mt/tokens`, Cloudflare Pages Functions, Resend REST API,
Cloudflare Turnstile, `node --test` (Node 22 strips TypeScript types; no new dependencies).

**Spec:** `docs/superpowers/specs/2026-12-18-contact-form-design.md`

## Global Constraints

- Tokens only: every colour, size, spacing and duration comes from `@mt/tokens` classes; `npm run lint` must pass.
- Status UI follows the owner's taste rules: a small coloured icon in a plain neutral box (thin `border-border-default`,
  `bg-background-surface`); no tinted surfaces, no side accent stripes. So the form's success/error boxes do not use `Alert`.
- No card around the form; never a card inside a card.
- Secrets only in Pages settings: `RESEND_API_KEY`, `TURNSTILE_SECRET_KEY`. Nothing secret in the repo.
- From: `Portfolio contact form <contact@merneldesign.dev>`; To: `EMAIL` from `apps/portfolio/lib/site.ts`; Reply-To: the
  visitor; Subject: `Portfolio message from {name}`.
- Copy (owner may change): heading "Send a message"; button "Send message" / "Sending…"; note "Sent straight to my inbox.
  Your email is used only to reply."; success "Message sent" + "Thanks, {name}. I usually reply within a couple of days.";
  error "Your message didn't send." + "Try again, or email me at {EMAIL}." (address as a `mailto:` link).
- Until `TURNSTILE_SITE_KEY` is set, the Contact page renders exactly as today.
- Done means: `npm run validate`, `cd apps/portfolio && npx tsc --noEmit && npm run lint`, `npx tsc -p functions`,
  `node --test`, and `npm run portfolio:build` all pass.

## Review Focus

1. HTML or a script in the name or message: escaped in the HTML email; CR/LF in the name never reaches the subject.
2. Resend down or `RESEND_API_KEY` missing: the visitor sees the error box with the email fallback, and what they typed stays.
3. Turnstile blocked (ad blocker) so no token is sent: the server refuses with `verification`, and the client shows the same fallback.
4. Double click on Send: one request only.
5. Whitespace-only or over-long fields: trimmed, then rejected with a field error, in the browser and on the server.

---

### Task 1: Shared validation

**Files:**
- Create: `apps/portfolio/lib/contact.ts`
- Test: `apps/portfolio/lib/contact.test.ts`

**Interfaces:**
- Produces:
  - `export const CONTACT_LIMITS = { name: 100, email: 254, message: 5000 } as const`
  - `export type ContactField = "name" | "email" | "message"`
  - `export type ContactInput = Record<ContactField, string>`
  - `export function validateContact(raw: Partial<Record<ContactField, unknown>>): { values: ContactInput; errors: Partial<Record<ContactField, string>> }`
    (values are trimmed strings; non-strings become `""`)
  - `export function validateField(field: ContactField, value: string): string | undefined`
  - Error copy: name empty "Enter your name."; email empty "Enter your email address."; email bad "Enter an email address like name@example.com."; message empty "Write a message."; too long "Keep this under {limit} characters." (limit formatted with `toLocaleString("en-US")`).

- [ ] **Step 1: Write failing tests** (`node:test` + `node:assert/strict`, import `./contact.ts`):
  `valid input → no errors, values trimmed` (`{ name: "  Ana ", email: "ana@example.com", message: " Hi " }` → `values.name === "Ana"`, `values.message === "Hi"`);
  `whitespace-only fields → all three empty errors`;
  `email without @ or domain dot → bad-email error` (`"ana"`, `"ana@x"`);
  `over-long → limit error` (`"a".repeat(101)` name → `"Keep this under 100 characters."`; 5001-char message → `"Keep this under 5,000 characters."`);
  `non-string values → treated as empty`.
- [ ] **Step 2:** Run `node --test apps/portfolio/lib/contact.test.ts` → FAIL (module missing).
- [ ] **Step 3:** Implement. Email check: `/^[^\s@]+@[^\s@]+\.[^\s@]+$/`. No imports.
- [ ] **Step 4:** Run the same command → PASS. Run `cd apps/portfolio && npx tsc --noEmit` → PASS (the test file uses a `.ts`
  import; if tsc rejects it, exclude `**/*.test.ts` in `apps/portfolio/tsconfig.json`).
- [ ] **Step 5:** Commit `Add shared contact form validation`.

### Task 2: The Pages Function

**Files:**
- Create: `functions/api/contact.ts`, `functions/tsconfig.json`
- Test: `functions/api/contact.test.ts`
- Modify: root `package.json` (script `"test": "node --test"`)

**Interfaces:**
- Consumes: `validateContact` from `../../apps/portfolio/lib/contact.ts`; `EMAIL` from `../../apps/portfolio/lib/site.ts`.
- Produces:
  - `export interface ContactEnv { RESEND_API_KEY?: string; TURNSTILE_SECRET_KEY?: string }`
  - `export async function handleContact(request: Request, env: ContactEnv, fetchFn: typeof fetch = fetch): Promise<Response>`
  - `export const onRequestPost = (ctx: { request: Request; env: ContactEnv }) => handleContact(ctx.request, ctx.env)`
  - Request body (JSON): `{ name, email, message, company, token }` (`company` is the honeypot, `token` the Turnstile response).
  - Responses (JSON): `200 { ok: true }`; `400 { ok: false, error: "invalid", fields }`; `403 { ok: false, error: "verification" }`;
    `500 { ok: false, error: "config" | "send" }`. Body that isn't JSON → 400 `invalid` with `fields: {}`.

- [ ] **Step 1: Write failing tests** with a stub `fetchFn` that records calls and answers by URL
  (`https://challenges.cloudflare.com/turnstile/v0/siteverify` → `{ success: true|false }`; `https://api.resend.com/emails` → 200 or 500):
  `valid + verified → 200, one Resend call` with headers `Authorization: Bearer <key>`, body `from`, `to: [EMAIL]`, `reply_to: visitor email`,
  `subject: "Portfolio message from Ana"`;
  `honeypot filled → 200, no fetch calls`;
  `invalid fields → 400 with fields, no fetch calls`;
  `Turnstile fails or token missing → 403 verification, no Resend call`;
  `missing secrets → 500 config, no fetch calls`;
  `Resend error → 500 send`;
  `name "Ana\r\nBcc: x" → subject has no CR/LF`; `message "<script>" → html contains "&lt;script&gt;"`.
- [ ] **Step 2:** Run `node --test functions/api/contact.test.ts` → FAIL.
- [ ] **Step 3:** Implement. Turnstile verify: `POST` form body `secret`, `response`, `remoteip` (from `CF-Connecting-IP` when
  present). Resend payload includes `text` and `html` (escape `& < > " '`; message newlines → `<br>`). Never include secrets
  or stack traces in responses. `functions/tsconfig.json`: `strict`, `noEmit`, `allowImportingTsExtensions`,
  `module`/`moduleResolution` `"bundler"`, `lib` `["ES2022","DOM"]`, include `["**/*.ts"]`.
- [ ] **Step 4:** Run the test → PASS; `npx tsc -p functions` → PASS; root `npm test` runs both test files → PASS.
- [ ] **Step 5:** Commit `Add the contact Pages Function (Resend + Turnstile)`.

### Task 3: The form and the Contact page

**Files:**
- Create: `apps/portfolio/components/sections/contact-form.tsx`
- Modify: `apps/portfolio/app/contact/page.tsx`, `apps/portfolio/lib/site.ts`

**Interfaces:**
- Consumes: `validateContact`, `validateField`, `CONTACT_LIMITS`, `ContactField` (Task 1); the `/api/contact` contract (Task 2);
  `FormField`, `Input`, `Textarea`, `Button` from `components/ui`.
- Produces: `export function ContactForm({ siteKey }: { siteKey: string })`; `export const TURNSTILE_SITE_KEY: string = ""` in `lib/site.ts`
  (with a comment naming the Pages secrets it pairs with).

- [ ] **Step 1:** Add `TURNSTILE_SITE_KEY`. In `page.tsx`, when it is set: a two-column grid on `lg` (form left, the existing
  cards stacked right, using an existing `grid-cols-*` column token), form first on phones; when empty, today's markup unchanged.
- [ ] **Step 2:** Build `ContactForm`: state `idle | sending | sent | error`; per-field errors on blur and on submit via
  `validateField`/`validateContact`; `maxLength` from `CONTACT_LIMITS`; a visually hidden, `tabIndex={-1}`, `autoComplete="off"`
  honeypot input named `company`; Turnstile loaded once from `https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit`
  and rendered into a div with `siteKey`, token kept in state and reset after each attempt; Send `disabled` and labelled
  "Sending…" while sending; `sent` replaces the form with the success box; `error` keeps the values and shows the error box
  above the button; focus moves to the box that appears. Boxes: `role="status"` (success) / `role="alert"` (error), neutral
  box per Global Constraints, `CheckCircle2` `text-feedback-success` / `AlertCircle` `text-feedback-error`, `size-icon-md`.
- [ ] **Step 3:** Verify by running `npm run portfolio:build` with `TURNSTILE_SITE_KEY` temporarily set to Turnstile's
  always-pass test key `1x00000000000000000000AA` (not committed), serve `out/`, stub `/api/contact` in Playwright, and
  screenshot `/contact` at 1440 and 390 in light and dark for: empty, field errors, sending, sent, error. With the key empty,
  `/contact` must match today's screenshot.
- [ ] **Step 4:** `cd apps/portfolio && npx tsc --noEmit && npm run lint` → PASS.
- [ ] **Step 5:** Commit `Add the contact form to the Contact page (off until the Turnstile key is set)`.

### Task 4: Docs and owner setup

**Files:**
- Modify: `apps/portfolio/CLAUDE.md` (Conventions: "Contact form" bullet; folder list: `functions/` note), `HANDOVER.md`
  (owner setup steps 1–5 from the spec, with the Pages secret names), `apps/portfolio/README.md` (Pages Functions live in `/functions`).

- [ ] **Step 1:** Write the docs.
- [ ] **Step 2:** Run the full Done list from Global Constraints → all PASS.
- [ ] **Step 3:** Commit `Document the contact form and its setup`; push; update PR 30's title and body.
