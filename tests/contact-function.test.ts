import { test } from "node:test";
import assert from "node:assert/strict";
import { handleContact } from "../functions/api/contact.ts";
import { EMAIL } from "../apps/portfolio/lib/site.ts";

const ENV = { RESEND_API_KEY: "re_test", TURNSTILE_SECRET_KEY: "ts_test" };
const VALID = { name: "Ana", email: "ana@example.com", purpose: "other", message: "Hello there", botcheck: "", token: "tok" };

type Call = { url: string; init?: RequestInit };

/** A stand-in for fetch: Turnstile answers `verified`, Resend answers `resendStatus`. */
function stubFetch({ verified = true, resendStatus = 200 } = {}) {
  const calls: Call[] = [];
  const fn = (async (input: string | URL | Request, init?: RequestInit) => {
    const url = String(input);
    calls.push({ url, init });
    if (url === "https://challenges.cloudflare.com/turnstile/v0/siteverify") {
      return Response.json({ success: verified });
    }
    if (url === "https://api.resend.com/emails") {
      return new Response(JSON.stringify({ id: "x" }), { status: resendStatus });
    }
    throw new Error(`unexpected fetch ${url}`);
  }) as typeof fetch;
  return { fn, calls };
}

function post(body: unknown) {
  return new Request("https://merneldesign.dev/api/contact", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: typeof body === "string" ? body : JSON.stringify(body),
  });
}

const resendCall = (calls: Call[]) => calls.find((c) => c.url === "https://api.resend.com/emails");

test("valid + verified → 200, one Resend call", async () => {
  const { fn, calls } = stubFetch();
  const res = await handleContact(post(VALID), ENV, fn);
  assert.equal(res.status, 200);
  assert.deepEqual(await res.json(), { ok: true });
  const sends = calls.filter((c) => c.url === "https://api.resend.com/emails");
  assert.equal(sends.length, 1);
  const headers = new Headers(sends[0].init?.headers);
  assert.equal(headers.get("Authorization"), "Bearer re_test");
  const body = JSON.parse(String(sends[0].init?.body));
  assert.equal(body.from, "Portfolio contact form <contact@merneldesign.dev>");
  assert.deepEqual(body.to, [EMAIL]);
  assert.equal(body.reply_to, "ana@example.com");
  assert.equal(body.subject, "Portfolio message from Ana");
});

test("trap field filled (e.g. by autofill) but Turnstile passes → the message is still sent", async () => {
  const { fn, calls } = stubFetch();
  const res = await handleContact(post({ ...VALID, botcheck: "Acme" }), ENV, fn);
  assert.equal(res.status, 200);
  assert.deepEqual(await res.json(), { ok: true });
  assert.equal(calls.filter((c) => c.url === "https://api.resend.com/emails").length, 1);
});

test("trap field filled and Turnstile fails → fake 200 for the bot, no Resend call", async () => {
  const { fn, calls } = stubFetch({ verified: false });
  const res = await handleContact(post({ ...VALID, botcheck: "Acme" }), ENV, fn);
  assert.equal(res.status, 200);
  assert.deepEqual(await res.json(), { ok: true });
  assert.equal(resendCall(calls), undefined);
});

test("invalid fields → 400 with fields, no fetch calls", async () => {
  const { fn, calls } = stubFetch();
  const res = await handleContact(post({ ...VALID, email: "nope", message: "  " }), ENV, fn);
  assert.equal(res.status, 400);
  const json = await res.json();
  assert.equal(json.error, "invalid");
  assert.ok(json.fields.email);
  assert.ok(json.fields.message);
  assert.equal(calls.length, 0);
});

test("body that isn't JSON → 400 invalid", async () => {
  const { fn } = stubFetch();
  const res = await handleContact(post("not json"), ENV, fn);
  assert.equal(res.status, 400);
  assert.deepEqual(await res.json(), { ok: false, error: "invalid", fields: {} });
});

test("Turnstile fails or token missing → 403 verification, no Resend call", async () => {
  for (const [body, verified] of [[VALID, false], [{ ...VALID, token: "" }, true]] as const) {
    const { fn, calls } = stubFetch({ verified });
    const res = await handleContact(post(body), ENV, fn);
    assert.equal(res.status, 403);
    assert.equal((await res.json()).error, "verification");
    assert.equal(resendCall(calls), undefined);
  }
});

test("oversized Turnstile token → 403 verification without calling siteverify or Resend", async () => {
  const { fn, calls } = stubFetch({ verified: true });
  const res = await handleContact(post({ ...VALID, token: "a".repeat(2049) }), ENV, fn);
  assert.equal(res.status, 403);
  assert.equal((await res.json()).error, "verification");
  assert.equal(calls.length, 0);
});

test("non-2xx Turnstile siteverify response → 403 verification, no Resend call", async () => {
  const calls: Call[] = [];
  const fn = (async (input: string | URL | Request, init?: RequestInit) => {
    const url = String(input);
    calls.push({ url, init });
    if (url === "https://challenges.cloudflare.com/turnstile/v0/siteverify") {
      return Response.json({ success: true }, { status: 502 });
    }
    throw new Error(`unexpected fetch ${url}`);
  }) as typeof fetch;
  const res = await handleContact(post(VALID), ENV, fn);
  assert.equal(res.status, 403);
  assert.equal((await res.json()).error, "verification");
  assert.equal(resendCall(calls), undefined);
});

test("missing secrets → 500 config, no fetch calls", async () => {
  const { fn, calls } = stubFetch();
  const res = await handleContact(post(VALID), { TURNSTILE_SECRET_KEY: "ts_test" }, fn);
  assert.equal(res.status, 500);
  assert.equal((await res.json()).error, "config");
  assert.equal(calls.length, 0);
});

test("Resend error → 500 send", async () => {
  const { fn } = stubFetch({ resendStatus: 500 });
  const res = await handleContact(post(VALID), ENV, fn);
  assert.equal(res.status, 500);
  assert.equal((await res.json()).error, "send");
});

test("CR/LF in the name never reaches the subject", async () => {
  const { fn, calls } = stubFetch();
  await handleContact(post({ ...VALID, name: "Ana\r\nBcc: x" }), ENV, fn);
  const body = JSON.parse(String(resendCall(calls)?.init?.body));
  assert.doesNotMatch(body.subject, /[\r\n]/);
});

test("HTML in the message is escaped in the html body", async () => {
  const { fn, calls } = stubFetch();
  await handleContact(post({ ...VALID, message: "<script>alert(1)</script>" }), ENV, fn);
  const body = JSON.parse(String(resendCall(calls)?.init?.body));
  assert.match(body.html, /&lt;script&gt;/);
  assert.doesNotMatch(body.html, /<script>/);
});

test("company, when given, goes in the subject (no line breaks) and both bodies (escaped in html)", async () => {
  const { fn, calls } = stubFetch();
  await handleContact(post({ ...VALID, company: "<b>Acme</b>\r\nLabs" }), ENV, fn);
  const body = JSON.parse(String(resendCall(calls)?.init?.body));
  assert.equal(body.subject, "Portfolio message from Ana (<b>Acme</b> Labs)");
  assert.match(body.text, /^Company: <b>Acme<\/b> Labs$/m);
  assert.match(body.html, /&lt;b&gt;Acme&lt;\/b&gt; Labs/);
  assert.doesNotMatch(body.html, /<b>Acme/);
});

test("no company → plain subject and no Company line", async () => {
  const { fn, calls } = stubFetch();
  await handleContact(post(VALID), ENV, fn);
  const body = JSON.parse(String(resendCall(calls)?.init?.body));
  assert.equal(body.subject, "Portfolio message from Ana");
  assert.doesNotMatch(body.text, /Company:/);
  assert.doesNotMatch(body.html, /Company:/);
});

test("company over 100 characters → 400 with a company field error, no fetch", async () => {
  const { fn, calls } = stubFetch();
  const res = await handleContact(post({ ...VALID, company: "a".repeat(101) }), ENV, fn);
  assert.equal(res.status, 400);
  assert.deepEqual((await res.json()).fields, { company: "Keep this under 100 characters." });
  assert.equal(calls.length, 0);
});

test("purpose picks the subject and adds an About line to both bodies", async () => {
  for (const [purpose, subject, about] of [
    ["job", "Job opportunity from Ana (Acme)", "A job opportunity"],
    ["project", "Project inquiry from Ana (Acme)", "A freelance or commissioned project"],
    ["other", "Portfolio message from Ana (Acme)", "Something else"],
  ] as const) {
    const { fn, calls } = stubFetch();
    await handleContact(post({ ...VALID, purpose, company: "Acme" }), ENV, fn);
    const body = JSON.parse(String(resendCall(calls)?.init?.body));
    assert.equal(body.subject, subject);
    assert.match(body.text, new RegExp(`^About: ${about}$`, "m"));
    assert.match(body.html, new RegExp(`<strong>About:</strong> ${about}`));
  }
});

test("purpose that isn't one of the options → 400 with a purpose field error, no fetch", async () => {
  const { fn, calls } = stubFetch();
  const res = await handleContact(post({ ...VALID, purpose: "spam" }), ENV, fn);
  assert.equal(res.status, 400);
  assert.deepEqual((await res.json()).fields, { purpose: "Choose what this is about." });
  assert.equal(calls.length, 0);
});

test("no purpose at all (a page loaded before the field existed) → sent as Something else", async () => {
  const { fn, calls } = stubFetch();
  const { purpose: _omit, ...withoutPurpose } = VALID;
  const res = await handleContact(post(withoutPurpose), ENV, fn);
  assert.equal(res.status, 200);
  const body = JSON.parse(String(resendCall(calls)?.init?.body));
  assert.equal(body.subject, "Portfolio message from Ana");
  assert.match(body.text, /^About: Something else$/m);
});
