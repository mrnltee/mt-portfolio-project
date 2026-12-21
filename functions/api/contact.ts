/**
 * POST /api/contact: the Contact page form's endpoint (a Cloudflare Pages Function; Pages builds from the
 * repo root, so this folder is where its functions live). It re-checks the fields, verifies the Turnstile
 * token, then sends the message to the owner's inbox through Resend, with Reply-To set to the visitor.
 *
 * Secrets, set in the Pages project's settings (never in the repo): RESEND_API_KEY, TURNSTILE_SECRET_KEY.
 * Tests: tests/contact-function.test.ts (kept outside functions/, where every file becomes a route).
 */
import { contactPurpose, validateContact } from "../../apps/portfolio/lib/contact.ts";
import { EMAIL } from "../../apps/portfolio/lib/site.ts";

export interface ContactEnv {
  RESEND_API_KEY?: string;
  TURNSTILE_SECRET_KEY?: string;
}

const FROM = "Portfolio contact form <contact@merneldesign.dev>";
const TURNSTILE_URL = "https://challenges.cloudflare.com/turnstile/v0/siteverify";
const RESEND_URL = "https://api.resend.com/emails";

type ErrorCode = "invalid" | "verification" | "config" | "send";

function reply(status: number, body: { ok: true } | { ok: false; error: ErrorCode; fields?: object }) {
  return Response.json(body, { status, headers: { "Cache-Control": "no-store" } });
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

async function verifyTurnstile(token: string, secret: string, ip: string | null, fetchFn: typeof fetch) {
  const form = new URLSearchParams({ secret, response: token });
  if (ip) form.set("remoteip", ip);
  try {
    const res = await fetchFn(TURNSTILE_URL, { method: "POST", body: form });
    if (!res.ok) return false;
    const data = (await res.json()) as { success?: boolean };
    return data.success === true;
  } catch {
    return false;
  }
}

export async function handleContact(
  request: Request,
  env: ContactEnv,
  fetchFn: typeof fetch = fetch,
): Promise<Response> {
  let raw: Record<string, unknown>;
  try {
    const parsed: unknown = await request.json();
    if (!parsed || typeof parsed !== "object") throw new Error("not an object");
    raw = parsed as Record<string, unknown>;
  } catch {
    return reply(400, { ok: false, error: "invalid", fields: {} });
  }

  // A page loaded before the purpose field existed sends none; treat that as "Something else" rather than
  // refusing a message whose form can't show the error.
  const { values, errors } = validateContact({ purpose: "other", ...raw });
  if (Object.keys(errors).length) return reply(400, { ok: false, error: "invalid", fields: errors });

  if (!env.RESEND_API_KEY || !env.TURNSTILE_SECRET_KEY) return reply(500, { ok: false, error: "config" });

  const token = typeof raw.token === "string" ? raw.token : "";
  const verified =
    token !== "" &&
    token.length <= 2048 &&
    (await verifyTurnstile(token, env.TURNSTILE_SECRET_KEY, request.headers.get("CF-Connecting-IP"), fetchFn));
  if (!verified) {
    // The hidden trap field never blocks on its own (browser autofill can fill it for a real visitor); it only
    // decides what a failed check gets back: a bot that filled it is told "sent", so it has no reason to retry.
    const trapped = typeof raw.botcheck === "string" && raw.botcheck.trim() !== "";
    return trapped ? reply(200, { ok: true }) : reply(403, { ok: false, error: "verification" });
  }

  const oneLine = (v: string) => v.replace(/[\r\n]+/g, " ");
  const name = oneLine(values.name);
  const company = oneLine(values.company);
  // validateContact only lets a listed purpose through, so this always finds one.
  const purpose = contactPurpose(values.purpose)!;
  const text =
    `Name: ${name}\nEmail: ${values.email}\n` +
    (company ? `Company: ${company}\n` : "") +
    `About: ${purpose.label}\n\n${values.message}`;
  const html =
    `<p><strong>Name:</strong> ${escapeHtml(name)}<br><strong>Email:</strong> ${escapeHtml(values.email)}` +
    (company ? `<br><strong>Company:</strong> ${escapeHtml(company)}` : "") +
    `<br><strong>About:</strong> ${escapeHtml(purpose.label)}` +
    `</p><p>${escapeHtml(values.message).replace(/\r?\n/g, "<br>")}</p>`;

  try {
    const res = await fetchFn(RESEND_URL, {
      method: "POST",
      headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: FROM,
        to: [EMAIL],
        reply_to: values.email,
        subject: `${purpose.subject} from ${name}` + (company ? ` (${company})` : ""),
        text,
        html,
      }),
    });
    if (!res.ok) return reply(500, { ok: false, error: "send" });
  } catch {
    return reply(500, { ok: false, error: "send" });
  }
  return reply(200, { ok: true });
}

export const onRequestPost = (ctx: { request: Request; env: ContactEnv }) => handleContact(ctx.request, ctx.env);
