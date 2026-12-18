import type { Config } from "tailwindcss";
// All design tokens (colors, fontSize, borderRadius, boxShadow, spacing, sizing, and now motion
// duration/easing) come from @mt/tokens via the preset, backed by --mt-* variables. Font families
// are the next/font loading stacks (--font-* vars, not design-token values).
import mtPreset from "@mt/tokens/tailwind";

const fontFamily = {
  display: ["var(--font-display)", "system-ui", "sans-serif"],
  sans: ["var(--font-sans)", "system-ui", "sans-serif"],
  mono: ["var(--font-mono)", "ui-monospace", "monospace"],
};

const config: Config = {
  // `mtPreset` is a generated .cjs; its literal fontSize tuples are valid at runtime but infer
  // too narrowly for Config under allowJs, so cast through unknown (per TS guidance).
  presets: [mtPreset as unknown as Partial<Config>],
  darkMode: "class",
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  // Tokens only. These keys REPLACE Tailwind's built-in scales, so p-6, w-64, max-w-2xl, text-sm,
  // rounded-lg, shadow-md, border-2, bg-black/50, duration-200 or delay-500 no longer compile; the
  // preset's `extend` adds the @mt token steps back (p-300, max-w-measure, text-body, rounded-card,
  // border-strong, duration-quick, delay-linger…). A bare transition-* class gets the quick duration and
  // standard easing tokens. What stays are keywords that are not design values: 0, auto, full, screen,
  // fit/min/max, fractions (w-1/2) and ease-linear. A missing value is a token proposal in
  // packages/tokens/src, never a literal here.
  theme: {
    // `px` is the default hairline token, so -mb-px / -ml-px overlaps match the border they overlap.
    spacing: ({ theme }) => ({ px: theme("borderWidth.default") }),
    maxWidth: ({ theme }) => ({
      none: "none",
      full: "100%",
      min: "min-content",
      max: "max-content",
      fit: "fit-content",
      // Numeric space steps only: the token scale's t-shirt keys (xs…3xl) would turn a familiar
      // max-w-2xl into a small spacing value instead of failing.
      ...Object.fromEntries(Object.entries(theme("spacing") ?? {}).filter(([k]) => /^\d+$/.test(k))),
    }),
    fontSize: {},
    borderRadius: { none: "0px" },
    borderWidth: { 0: "0px" },
    boxShadow: { none: "none" },
    blur: { none: "0" },
    backdropBlur: { none: "0" },
    // `ring` draws with the same width scale as `border` (ring = the default hairline).
    ringWidth: ({ theme }) => theme("borderWidth") ?? {},
    // Underline offsets are small space steps: underline-offset-25 (2px), underline-offset-50 (4px).
    textUnderlineOffset: ({ theme }) => ({
      auto: "auto",
      ...Object.fromEntries(Object.entries(theme("spacing") ?? {}).filter(([k]) => /^\d+$/.test(k))),
    }),
    colors: { inherit: "inherit", current: "currentColor", transparent: "transparent" },
    transitionDuration: { 0: "0s" },
    transitionDelay: { 0: "0s" },
    transitionTimingFunction: { linear: "linear" },
    // Tailwind's keyframes, timed by the loop tokens instead of its own 1s / 2s.
    animation: {
      none: "none",
      spin: "spin var(--mt-motion-loop-spin) linear infinite",
      pulse: "pulse var(--mt-motion-loop-pulse) var(--mt-motion-easing-standard) infinite",
    },
    extend: {
      fontFamily,
      // Tailwind's default aria variants omit `invalid`; enable it so
      // `aria-invalid:*` utilities (e.g. the Input error border) generate.
      aria: {
        invalid: 'invalid="true"',
      },
    },
  },
  plugins: [],
};
export default config;
