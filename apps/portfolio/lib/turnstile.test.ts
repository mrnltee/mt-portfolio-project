import { test } from "node:test";
import assert from "node:assert/strict";
import {
  TURNSTILE_SRC,
  createTurnstileController,
  createTurnstileLoader,
  type TurnstileApi,
  type TurnstileRenderOptions,
  type TurnstileState,
} from "./turnstile.ts";

interface FakeScript {
  src: string;
  async: boolean;
  removed: boolean;
  listeners: Map<string, Array<() => void>>;
  addEventListener: (event: string, fn: () => void) => void;
  remove: () => void;
  emit: (event: string) => void;
}

function makeFakeDom() {
  const scripts: FakeScript[] = [];
  const win: { turnstile?: TurnstileApi } = {};
  const makeScript = (): FakeScript => {
    const script: FakeScript = {
      src: "",
      async: false,
      removed: false,
      listeners: new Map(),
      addEventListener(event, fn) {
        const list = script.listeners.get(event) ?? [];
        list.push(fn);
        script.listeners.set(event, list);
      },
      remove() {
        script.removed = true;
        const idx = scripts.indexOf(script);
        if (idx >= 0) scripts.splice(idx, 1);
      },
      emit(event) {
        for (const fn of [...(script.listeners.get(event) ?? [])]) fn();
      },
    };
    return script;
  };
  const doc = {
    querySelector(selector: string) {
      return scripts.find((s) => selector.includes(s.src)) ?? null;
    },
    createElement() {
      return makeScript();
    },
    head: {
      appendChild(el: FakeScript) {
        scripts.push(el);
        return el;
      },
    },
  };
  return { doc, win, scripts, makeScript };
}

function makeFakeApi() {
  let nextId = 1;
  let lastOptions: TurnstileRenderOptions | null = null;
  let responseValue: string | undefined = undefined;
  const rendered: Array<{ id: string; options: TurnstileRenderOptions }> = [];
  const resets: string[] = [];
  const removed: string[] = [];

  const api: TurnstileApi = {
    render(_el, options) {
      const id = `w-${nextId++}`;
      lastOptions = options;
      rendered.push({ id, options });
      return id;
    },
    reset(id) {
      resets.push(id);
    },
    remove(id) {
      removed.push(id);
    },
    getResponse() {
      return responseValue;
    },
  };

  return {
    api,
    rendered,
    resets,
    removed,
    get options() {
      if (!lastOptions) throw new Error("render was not called");
      return lastOptions;
    },
    setResponse(v: string | undefined) {
      responseValue = v;
    },
  };
}

const FAKE_EL = {} as HTMLElement;

test("loader: resolves immediately when window.turnstile already exists", async () => {
  const { doc, win, scripts } = makeFakeDom();
  const { api } = makeFakeApi();
  win.turnstile = api;

  const load = createTurnstileLoader(doc as never, win);
  const result = await load();
  assert.equal(result, api);
  assert.equal(scripts.length, 0);
});

test("loader: deduplicates concurrent loads and resolves once script loads", async () => {
  const { doc, win, scripts } = makeFakeDom();
  const { api } = makeFakeApi();

  const load = createTurnstileLoader(doc as never, win);
  const p1 = load();
  const p2 = load();

  assert.equal(scripts.length, 1);
  assert.equal(scripts[0].src, TURNSTILE_SRC);
  assert.equal(scripts[0].async, true);

  win.turnstile = api;
  scripts[0].emit("load");

  assert.deepEqual(await Promise.all([p1, p2]), [api, api]);
});

test("loader: removes failed script so a retry appends a fresh script and succeeds", async () => {
  const { doc, win, scripts } = makeFakeDom();
  const { api } = makeFakeApi();
  const load = createTurnstileLoader(doc as never, win);

  const first = load();
  assert.equal(scripts.length, 1);
  const failedScript = scripts[0];
  failedScript.emit("error");

  await assert.rejects(first);
  assert.equal(failedScript.removed, true);
  assert.equal(scripts.length, 0);

  const second = load();
  assert.equal(scripts.length, 1);
  assert.notEqual(scripts[0], failedScript);
  win.turnstile = api;
  scripts[0].emit("load");

  assert.equal(await second, api);
});

test("loader: replaces a stale untracked script tag instead of hanging", async () => {
  const { doc, win, scripts, makeScript } = makeFakeDom();
  const { api } = makeFakeApi();

  const stale = makeScript();
  stale.src = TURNSTILE_SRC;
  scripts.push(stale);

  const load = createTurnstileLoader(doc as never, win);
  const p = load();

  assert.equal(stale.removed, true);
  assert.equal(scripts.length, 1);
  assert.notEqual(scripts[0], stale);

  win.turnstile = api;
  scripts[0].emit("load");
  assert.equal(await p, api);
});

test("controller: returns cached token immediately when already ready", async () => {
  const fake = makeFakeApi();
  const states: TurnstileState[] = [];
  const ctrl = createTurnstileController({ onStateChange: (s) => states.push(s) });

  ctrl.mount(FAKE_EL, fake.api, { siteKey: "site-1", theme: "light" });
  assert.equal(fake.options.sitekey, "site-1");
  assert.equal(fake.options.appearance, "interaction-only");
  assert.equal(fake.options.action, "contact");
  assert.equal(fake.options.theme, "light");

  fake.options.callback?.("tok-1");
  const res = await ctrl.getToken(100);
  assert.deepEqual(res, { ok: true, token: "tok-1" });
  assert.deepEqual(states, ["loading", "ready"]);
  assert.equal(fake.resets.length, 0);
});

test("controller: falls back to api.getResponse when callback was missed", async () => {
  const fake = makeFakeApi();
  const ctrl = createTurnstileController();
  ctrl.mount(FAKE_EL, fake.api, { siteKey: "site-1", theme: "dark" });

  fake.setResponse("tok-from-api");
  const res = await ctrl.getToken(100);
  assert.deepEqual(res, { ok: true, token: "tok-from-api" });
  assert.equal(fake.resets.length, 0);
});

test("controller: waits for in-flight token instead of failing early or resetting", async () => {
  const fake = makeFakeApi();
  const ctrl = createTurnstileController();
  ctrl.mount(FAKE_EL, fake.api, { siteKey: "site-1", theme: "light" });

  const pending = ctrl.getToken(500);
  setTimeout(() => fake.options.callback?.("tok-delayed"), 15);

  const res = await pending;
  assert.deepEqual(res, { ok: true, token: "tok-delayed" });
  assert.equal(fake.resets.length, 0);
});

test("controller: interactive challenge cancels wait immediately without resetting widget", async () => {
  const fake = makeFakeApi();
  const states: TurnstileState[] = [];
  const tokens: string[] = [];
  const ctrl = createTurnstileController({
    onStateChange: (s) => states.push(s),
    onToken: (t) => tokens.push(t),
  });
  ctrl.mount(FAKE_EL, fake.api, { siteKey: "site-1", theme: "light" });

  const pending = ctrl.getToken(500);
  fake.options["before-interactive-callback"]?.();

  const res = await pending;
  assert.deepEqual(res, { ok: false, reason: "interactive" });
  assert.equal(fake.resets.length, 0);

  // Calling getToken again while still interactive returns immediately without reset.
  const second = await ctrl.getToken(500);
  assert.deepEqual(second, { ok: false, reason: "interactive" });
  assert.equal(fake.resets.length, 0);

  // Solving the interactive checkbox delivers the token and updates state.
  fake.options.callback?.("tok-interactive");
  assert.deepEqual(tokens, ["tok-interactive"]);
  assert.deepEqual(await ctrl.getToken(100), { ok: true, token: "tok-interactive" });
  assert.deepEqual(states, ["loading", "interactive", "ready"]);
});

test("controller: expired token transitions to loading and waits for refreshed token", async () => {
  const fake = makeFakeApi();
  const states: TurnstileState[] = [];
  const ctrl = createTurnstileController({ onStateChange: (s) => states.push(s) });
  ctrl.mount(FAKE_EL, fake.api, { siteKey: "site-1", theme: "light" });

  fake.options.callback?.("tok-old");
  fake.options["expired-callback"]?.();

  const pending = ctrl.getToken(500);
  setTimeout(() => fake.options.callback?.("tok-fresh"), 15);

  assert.deepEqual(await pending, { ok: true, token: "tok-fresh" });
  assert.deepEqual(states, ["loading", "ready", "loading", "ready"]);
});

test("controller: error-callback and timeout-callback resolve pending waiters cleanly and allow recovery", async () => {
  const fake = makeFakeApi();
  const states: TurnstileState[] = [];
  const ctrl = createTurnstileController({ onStateChange: (s) => states.push(s) });
  ctrl.mount(FAKE_EL, fake.api, { siteKey: "site-1", theme: "light" });

  const pending = ctrl.getToken(500);
  fake.options["error-callback"]?.("600010");
  assert.deepEqual(await pending, { ok: false, reason: "error", code: "600010" });

  // A subsequent auto-retry that succeeds moves state back to ready.
  fake.options.callback?.("tok-recovered");
  assert.deepEqual(await ctrl.getToken(100), { ok: true, token: "tok-recovered" });
  assert.deepEqual(states, ["loading", "error", "ready"]);
});

test("controller: times out cleanly when Turnstile never responds", async () => {
  const fake = makeFakeApi();
  const ctrl = createTurnstileController();
  ctrl.mount(FAKE_EL, fake.api, { siteKey: "site-1", theme: "light" });

  const res = await ctrl.getToken(20);
  assert.deepEqual(res, { ok: false, reason: "timeout" });
  assert.equal(fake.resets.length, 0);
});

test("controller: consumeAndReset only resets after token consumption and clears cached token", async () => {
  const fake = makeFakeApi();
  const ctrl = createTurnstileController();
  ctrl.mount(FAKE_EL, fake.api, { siteKey: "site-1", theme: "light" });

  fake.options.callback?.("tok-1");
  assert.deepEqual(await ctrl.getToken(50), { ok: true, token: "tok-1" });

  ctrl.consumeAndReset();
  assert.deepEqual(fake.resets, ["w-1"]);

  // Token was cleared, so a new call waits until Turnstile issues a fresh token.
  const pending = ctrl.getToken(500);
  setTimeout(() => fake.options.callback?.("tok-2"), 15);
  assert.deepEqual(await pending, { ok: true, token: "tok-2" });
});

test("controller: retryVisible removes previous widget and re-renders with appearance always", async () => {
  const fake = makeFakeApi();
  const ctrl = createTurnstileController();
  ctrl.mount(FAKE_EL, fake.api, { siteKey: "site-1", theme: "light" });
  fake.options["error-callback"]?.("300030");

  ctrl.retryVisible(FAKE_EL, fake.api, { siteKey: "site-1", theme: "dark" });

  assert.deepEqual(fake.removed, ["w-1"]);
  assert.equal(fake.rendered.length, 2);
  assert.equal(fake.options.appearance, "always");
  assert.equal(fake.options.theme, "dark");

  fake.options.callback?.("tok-visible");
  assert.deepEqual(await ctrl.getToken(100), { ok: true, token: "tok-visible" });
});

test("controller: destroy cancels pending waiter and removes widget", async () => {
  const fake = makeFakeApi();
  const ctrl = createTurnstileController();
  ctrl.mount(FAKE_EL, fake.api, { siteKey: "site-1", theme: "light" });

  const pending = ctrl.getToken(500);
  ctrl.destroy();

  assert.deepEqual(await pending, { ok: false, reason: "unmounted" });
  assert.deepEqual(fake.removed, ["w-1"]);
});
