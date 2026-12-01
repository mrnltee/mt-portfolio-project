import * as React from "react";
import type { ComponentType } from "react";
import { SANDBOX_MODULES } from "./registry";

/** Keys the module interop and React probe on their own; never treat them as a missing export. */
const PASSTHROUGH = new Set(["__esModule", "default", "then", "toJSON", "$$typeof"]);

/** Wrap a module so importing a name it doesn't export fails with a message a person can act on. */
function strictModule(path: string, mod: Record<string, unknown>) {
  return new Proxy(mod, {
    get(target, key) {
      if (typeof key === "symbol" || PASSTHROUGH.has(key) || key in target) return target[key as string];
      const names = Object.keys(target).filter((k) => k !== "default");
      const hint = path === "lucide-react" ? `Icons available here: ${names.join(", ")}.` : `It exports: ${names.join(", ")}.`;
      throw new Error(`"${key}" isn't exported by "${path}". ${hint}`);
    },
  });
}

const modules = Object.fromEntries(Object.entries(SANDBOX_MODULES).map(([path, mod]) => [path, strictModule(path, mod)]));

function sandboxRequire(path: string) {
  const mod = modules[path];
  if (!mod) {
    throw new Error(
      `The sandbox can't import "${path}". You can import from "react", "lucide-react", "@/lib/utils" and "@/components/ui/…".`,
    );
  }
  return mod;
}

/**
 * Compile a TSX module in the browser and return its default export. sucrase strips the types,
 * turns JSX into React.createElement and imports into require() calls, which resolve against the
 * fixed registry of this site's own components. Loaded on demand, so only the sandbox page pays for it.
 */
export async function compileExample(code: string): Promise<ComponentType> {
  const { transform } = await import("sucrase");
  const { code: js } = transform(code, {
    transforms: ["typescript", "jsx", "imports"],
    production: true,
    filePath: "Example.tsx",
  });

  const exports: { default?: unknown } = {};
  // The visitor's own code, run in their own browser, against a fixed set of modules.
  new Function("require", "exports", "React", js)(sandboxRequire, exports, React);

  if (typeof exports.default !== "function") {
    throw new Error("Nothing to render. Export a component: `export default function Example() { … }`.");
  }
  return exports.default as ComponentType;
}
