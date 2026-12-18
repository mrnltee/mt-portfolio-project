import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";
import path from "node:path";
import tailwind from "eslint-plugin-tailwindcss";

/*
 * Tokens only (see .impeccable.md and CLAUDE.md). tailwind.config.ts replaces Tailwind's built-in
 * scales, so p-6 or max-w-2xl no longer generate CSS. On its own that fails silently, so lint makes it
 * loud: tailwindcss/no-custom-classname reports any class the strict config does not generate and no
 * stylesheet defines. mt/no-raw-arbitrary-value catches what bypasses the theme: a bracket value
 * holding a raw length, duration or colour (w-[37px], text-[#333], duration-[300ms]). Viewport and
 * container units, ratios, var() and theme() stay allowed.
 */
const RAW_IN_BRACKETS = /(?<![\w-])(?:\d*\.)?\d+(?:px|rem|em|ch|ex|pt|ms|s)(?![\w-])|#[0-9a-fA-F]{3,8}\b|\b(?:rgba?|hsla?|oklch|oklab|lab|lch)\(/;
const ARBITRARY = /\[([^\]\s]+)\]/g;

const noRawArbitraryValue = {
  meta: {
    type: "problem",
    docs: { description: "Arbitrary Tailwind values must not hold raw lengths, durations or colours." },
    messages: {
      raw: "`[{{value}}]` hardcodes a value. Use an @mt token class, or var(--mt-*) / theme() inside the brackets; propose a token in packages/tokens/src if none fits.",
    },
    schema: [],
  },
  create(context) {
    const check = (node, text) => {
      if (typeof text !== "string" || !text.includes("[")) return;
      for (const [, value] of text.matchAll(ARBITRARY)) {
        // Strip token references first, so theme(spacing.400) or var(--mt-space-2xl) never trip the check.
        const raw = value.replace(/var\([^)]*\)|theme\([^)]*\)/g, "");
        if (RAW_IN_BRACKETS.test(raw)) context.report({ node, messageId: "raw", data: { value } });
      }
    };
    return {
      Literal: (node) => check(node, node.value),
      TemplateElement: (node) => check(node, node.value.cooked),
    };
  },
};

export default defineConfig([
  ...nextVitals,
  ...nextTs,
  {
    files: ["app/**/*.{ts,tsx}", "components/**/*.{ts,tsx}"],
    plugins: { tailwindcss: tailwind, mt: { rules: { "no-raw-arbitrary-value": noRawArbitraryValue } } },
    settings: {
      tailwindcss: {
        config: path.join(import.meta.dirname, "tailwind.config.ts"),
        callees: ["cn", "clsx", "cva"],
        cssFiles: ["app/**/*.css"],
        // Classes styled by third-party CSS, not Tailwind: the Material Symbols icon font.
        whitelist: ["material-symbols-outlined"],
      },
    },
    rules: {
      "tailwindcss/no-custom-classname": "error",
      "mt/no-raw-arbitrary-value": "error",
      // Motion timing in JS comes from @mt/tokens/motion too. 0 (off) stays allowed.
      "no-restricted-syntax": [
        "error",
        {
          selector: "Property[key.name=/^(duration|delay|visualDuration|stiffness|damping|mass|staggerChildren|delayChildren)$/] > Literal[raw=/^(?!0$)[0-9.]+$/]",
          message: "Hardcoded motion value. Use motion.duration / motion.delay from @mt/tokens/motion (ms, divide by 1000 for Framer Motion).",
        },
        {
          selector: "JSXAttribute[name.name=/^(duration|delayDuration|skipDelayDuration)$/] Literal[raw=/^(?!0$)[0-9.]+$/]",
          message: "Hardcoded timing. Use motion.dwell / motion.delay from @mt/tokens/motion.",
        },
        {
          selector: "CallExpression[callee.name=/^(setTimeout|setInterval)$/] > Literal.arguments:nth-child(2)[raw=/^(?!0$)[0-9]+$/]",
          message: "Hardcoded wait. Use motion.dwell / motion.delay from @mt/tokens/motion.",
        },
      ],
    },
  },
  globalIgnores([".next/**", "out/**", "build/**", "next-env.d.ts"]),
]);
