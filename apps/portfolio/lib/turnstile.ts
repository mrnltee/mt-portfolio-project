/**
 * Client-side Cloudflare Turnstile script loader and widget lifecycle controller.
 * Kept free of React imports so `node --test` tests it directly (see turnstile.test.ts).
 */

export const TURNSTILE_SRC = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
export const TURNSTILE_WAIT_MS = 12_000;

export type TurnstileTheme = "light" | "dark" | "auto";
export type TurnstileAppearance = "always" | "execute" | "interaction-only";
export type TurnstileState = "loading" | "ready" | "interactive" | "error";

export interface TurnstileRenderOptions {
  sitekey: string;
  action?: string;
  theme?: TurnstileTheme;
  appearance?: TurnstileAppearance;
  "refresh-expired"?: "auto" | "manual" | "never";
  retry?: "auto" | "never";
  callback?: (token: string) => void;
  "expired-callback"?: () => void;
  "error-callback"?: (errorCode?: string | number) => boolean | void;
  "timeout-callback"?: () => void;
  "before-interactive-callback"?: () => void;
  "after-interactive-callback"?: () => void;
}

export interface TurnstileApi {
  render: (el: HTMLElement, options: TurnstileRenderOptions) => string;
  reset: (widgetId: string) => void;
  remove: (widgetId: string) => void;
  getResponse?: (widgetId: string) => string | undefined;
}

export type TurnstileTokenResult =
  | { ok: true; token: string }
  | { ok: false; reason: "interactive" | "error" | "timeout" | "unmounted"; code?: string | number };

export interface TurnstileMountOptions {
  siteKey: string;
  theme: TurnstileTheme;
  appearance?: TurnstileAppearance;
}

interface ScriptLike {
  src: string;
  async: boolean;
  addEventListener: (event: string, listener: () => void) => void;
  remove: () => void;
}

interface DocumentLike {
  querySelector: (selector: string) => ScriptLike | null;
  createElement: (tag: string) => ScriptLike;
  head: { appendChild: (el: ScriptLike) => unknown };
}

interface WindowLike {
  turnstile?: TurnstileApi;
}

/**
 * Loads Turnstile's script once per page, deduplicating concurrent requests and cleaning up failed or stale
 * `<script>` tags so a later retry actually reloads the script instead of hanging on a dead element.
 */
export function createTurnstileLoader(doc?: DocumentLike, win?: WindowLike) {
  let inflight: Promise<TurnstileApi> | null = null;

  return function loadTurnstile(): Promise<TurnstileApi> {
    const targetWin = win ?? (typeof window !== "undefined" ? (window as unknown as WindowLike) : undefined);
    const targetDoc = doc ?? (typeof document !== "undefined" ? (document as unknown as DocumentLike) : undefined);
    if (!targetWin || !targetDoc) return Promise.reject(new Error("Turnstile requires a browser environment."));
    if (targetWin.turnstile) return Promise.resolve(targetWin.turnstile);
    if (inflight) return inflight;

    inflight = new Promise<TurnstileApi>((resolve, reject) => {
      const existing = targetDoc.querySelector(`script[src="${TURNSTILE_SRC}"]`);
      if (existing) existing.remove();

      const script = targetDoc.createElement("script");
      script.src = TURNSTILE_SRC;
      script.async = true;

      const fail = () => {
        script.remove();
        inflight = null;
        reject(new Error("Failed to load Cloudflare Turnstile."));
      };

      script.addEventListener("load", () => {
        if (targetWin.turnstile) {
          inflight = null;
          resolve(targetWin.turnstile);
        } else {
          fail();
        }
      });
      script.addEventListener("error", fail);
      targetDoc.head.appendChild(script);
    });

    return inflight;
  };
}

export const loadTurnstile = createTurnstileLoader();

export interface TurnstileControllerCallbacks {
  onStateChange?: (state: TurnstileState) => void;
  onToken?: (token: string) => void;
}

export interface TurnstileController {
  mount: (container: HTMLElement, api: TurnstileApi, options: TurnstileMountOptions) => void;
  retryVisible: (container: HTMLElement, api: TurnstileApi, options: Omit<TurnstileMountOptions, "appearance">) => void;
  getToken: (timeoutMs?: number) => Promise<TurnstileTokenResult>;
  consumeAndReset: () => void;
  getState: () => TurnstileState;
  getAppearance: () => TurnstileAppearance;
  isMounted: () => boolean;
  destroy: () => void;
}

/**
 * Coordinates a single explicitly-rendered Turnstile widget so form submission waits for in-flight checks,
 * never wipes out an interactive challenge with a premature reset, and can promote a stalled invisible widget
 * to a visible one (`appearance: "always"`) for recovery.
 */
export function createTurnstileController(callbacks: TurnstileControllerCallbacks = {}): TurnstileController {
  let api: TurnstileApi | null = null;
  let widgetId: string | null = null;
  let token = "";
  let state: TurnstileState = "loading";
  let appearance: TurnstileAppearance = "interaction-only";
  let lastErrorCode: string | number | undefined;
  let waiter: {
    resolve: (result: TurnstileTokenResult) => void;
    timer: ReturnType<typeof setTimeout>;
  } | null = null;

  const setState = (next: TurnstileState) => {
    if (state === next) return;
    state = next;
    callbacks.onStateChange?.(next);
  };

  const settleWaiter = (result: TurnstileTokenResult) => {
    if (!waiter) return;
    const current = waiter;
    waiter = null;
    clearTimeout(current.timer);
    current.resolve(result);
  };

  const readCurrentToken = () => {
    if (token) return token;
    if (api && widgetId && typeof api.getResponse === "function") {
      const response = api.getResponse(widgetId);
      if (typeof response === "string" && response.length > 0) {
        token = response;
        return token;
      }
    }
    return "";
  };

  const removeWidget = () => {
    if (api && widgetId) {
      try {
        api.remove(widgetId);
      } catch {
        // Ignore teardown errors if Turnstile already cleaned up the node.
      }
    }
    widgetId = null;
  };

  const mount = (container: HTMLElement, turnstileApi: TurnstileApi, options: TurnstileMountOptions) => {
    removeWidget();
    api = turnstileApi;
    token = "";
    lastErrorCode = undefined;
    appearance = options.appearance ?? "interaction-only";
    state = "loading";
    callbacks.onStateChange?.("loading");

    widgetId = turnstileApi.render(container, {
      sitekey: options.siteKey,
      action: "contact",
      theme: options.theme,
      appearance,
      "refresh-expired": "auto",
      retry: "auto",
      callback: (nextToken: string) => {
        token = nextToken;
        lastErrorCode = undefined;
        setState("ready");
        settleWaiter({ ok: true, token: nextToken });
        callbacks.onToken?.(nextToken);
      },
      "before-interactive-callback": () => {
        token = "";
        setState("interactive");
        settleWaiter({ ok: false, reason: "interactive" });
      },
      "after-interactive-callback": () => {
        if (!token && state === "interactive") setState("loading");
      },
      "expired-callback": () => {
        token = "";
        setState("loading");
      },
      "timeout-callback": () => {
        token = "";
        setState("error");
        settleWaiter({ ok: false, reason: "timeout" });
      },
      "error-callback": (code?: string | number) => {
        token = "";
        lastErrorCode = code;
        setState("error");
        settleWaiter({ ok: false, reason: "error", ...(code !== undefined ? { code } : {}) });
      },
    });
  };

  const retryVisible = (
    container: HTMLElement,
    turnstileApi: TurnstileApi,
    options: Omit<TurnstileMountOptions, "appearance">,
  ) => {
    settleWaiter({ ok: false, reason: "error" });
    mount(container, turnstileApi, { ...options, appearance: "always" });
  };

  const getToken = (timeoutMs: number = TURNSTILE_WAIT_MS): Promise<TurnstileTokenResult> => {
    const existing = readCurrentToken();
    if (existing) {
      setState("ready");
      return Promise.resolve({ ok: true, token: existing });
    }
    if (state === "interactive") {
      return Promise.resolve({ ok: false, reason: "interactive" });
    }
    if (state === "error") {
      return Promise.resolve({
        ok: false,
        reason: "error",
        ...(lastErrorCode !== undefined ? { code: lastErrorCode } : {}),
      });
    }
    if (!api || !widgetId) {
      return Promise.resolve({ ok: false, reason: "error" });
    }

    settleWaiter({ ok: false, reason: "timeout" });
    return new Promise<TurnstileTokenResult>((resolve) => {
      const timer = setTimeout(() => {
        if (!waiter || waiter.resolve !== resolve) return;
        waiter = null;
        resolve({ ok: false, reason: "timeout" });
      }, timeoutMs);
      waiter = { resolve, timer };
    });
  };

  const consumeAndReset = () => {
    token = "";
    lastErrorCode = undefined;
    if (api && widgetId) {
      setState("loading");
      api.reset(widgetId);
    }
  };

  const destroy = () => {
    settleWaiter({ ok: false, reason: "unmounted" });
    token = "";
    removeWidget();
    api = null;
  };

  return {
    mount,
    retryVisible,
    getToken,
    consumeAndReset,
    getState: () => state,
    getAppearance: () => appearance,
    isMounted: () => widgetId !== null,
    destroy,
  };
}
