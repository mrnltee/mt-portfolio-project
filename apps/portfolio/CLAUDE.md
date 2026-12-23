# CLAUDE.md

Reference for future edits to this project — read this before adding pages or components.

## Stack

Next.js 16 (App Router, React 19) + TypeScript + Tailwind CSS + Framer Motion. Static export (`out/`), hosted on Cloudflare Pages,
no backend apart from one Pages Function (the contact form, see Conventions). This app lives in the **`mt-design-system` monorepo** as `apps/portfolio` and
consumes the `@mt/tokens` workspace package (`packages/tokens`). Run it with
`npm run portfolio:dev` from the monorepo root (or `npm run dev` from this folder).

## Design token system

**Single source of truth:** the **`@mt/tokens`** package (`packages/tokens` in the monorepo) —
NOT a local file. Tokens are authored as DTCG JSON in `packages/tokens/src/**` across four tiers
(**Primitive → Brand → Semantic → Component**) and built into consumer artifacts. There is no
`lib/tokens.ts` — do not recreate one. Never hardcode a hex, px size, or duration in a component;
use a token class or `--mt-*` CSS variable.

### How tokens reach the app

- **Tailwind preset** — `tailwind.config.ts` imports `@mt/tokens/tailwind`, which supplies the
  `colors`, `fontSize`, `borderRadius`, `boxShadow`, `spacing`/`sizing`, and motion
  `duration`/`easing` scales as utility classes.
- **Runtime CSS variables** — `app/layout.tsx` imports `@mt/tokens/css`, exposing layered
  `--mt-color-*` (and other `--mt-*`) variables under `:root`, `[data-theme="light|dark"]`, and
  `[data-brand="a|b|c"]`. `app/globals.css` reads these (e.g. the body background/text, the
  default `border-color`, the `.focus-ring` outline) — it no longer defines any `--color-*`
  blocks itself.
- **To change a token value:** edit `packages/tokens/src/**` and rebuild with
  `npm run tokens:build` (monorepo root). The portfolio's `prebuild` script also rebuilds tokens
  before `next build`, so CI/Cloudflare Pages always has fresh output.

### Primitive vs. semantic colors

- **Semantic classes are what components use** (grouped `background` / `text` / `border` /
  `action` / `feedback` / `focus` / `overlay`):
  `bg-background-canvas` (page), `bg-background-surface`, `bg-background-surface-subtle`;
  `text-text-primary` / `text-text-secondary` / `text-text-tertiary` / `text-text-inverse`;
  `border-border-default` / `-subtle` / `-strong` / `-focus`;
  `bg-action-primary` / `text-action-primary`;
  `text-feedback-error` / `-warning` / `-success` / `-info`, `bg-feedback-error-surface`, etc.
- **Primitive ramps** (`sand`, `burnt-orange`, `green`, `amber`, `red`, …) compile to classes like
  `bg-green-500` and are for one-off decorative use only. Prefer a semantic class so theming and the
  accent setting "just work" (the brand mark strokes use `--mt-color-action-primary`).
- **Roles added in the Nov 2026 redesign:** `text-text-link` (eyebrows, links), `border-border-control`
  (input boundaries, ≥3:1), `bg-background-logo-plate` + `text-text-on-logo-plate` (employer logos),
  `bg-background-tint-green|blue|violet` (decorative panels behind project screenshots; never put text
  on them). The current nav item is `text-action-on-accent-subtle` on `bg-action-accent-subtle`.

### Theming (light/dark + brand)

- **Light/dark:** `next-themes` (`ThemeProvider`, `attribute={["class","data-theme"]}`,
  `defaultTheme="light"`, wired via `components/theme-provider.tsx` + `ThemeToggle`) sets
  `data-theme` on `<html>`, and the semantic `--mt-*` variables flip automatically. A `dark`
  class is emitted too (so Tailwind `dark:` utilities work), but you almost never need it — use
  semantic classes. **Never write a component-level `dark:` color override.**
- **Brand:** `<html data-brand="a">` pins the app to Brand A. The token system is multi-brand
  (`a`/`b`/`c`); the portfolio consumes one brand.
- **Accent (site setting):** `<html data-accent={SITE_ACCENT}>`, set in `lib/site.ts`. Change that one
  value to repaint buttons, links, focus rings, tags, the nav highlight and the brand mark:
  `"burnt-orange"` (default) | `"terracotta"` | `"pine"` | `"oxblood"` | `"ochre"` | `"ink"`. The type comes
  from `@mt/tokens` (`overlays.accent.values`), so a value the tokens don't ship fails `tsc`, and
  `npm run validate` checks every accent against the WCAG AA pairs in light and dark. Never use a
  primitive accent ramp (e.g. `bg-burnt-orange-500`) in a component; use the semantic classes.

### Other scales

- **Typography** — `text-display`, `text-h1`…`text-h4`, `text-body-lg`, `text-body`,
  `text-body-sm`, `text-label`, `text-caption`, `text-overline`, `text-code` (line-height and
  letter-spacing baked in). Apply weight/family separately via `font-display`/`font-sans`/
  `font-mono` + `font-bold`/`font-semibold`.
- **Spacing** — margin, padding, gap and offsets use the token steps: `p-300`, `gap-150`, `mt-100`,
  `-mx-50`, `top-150`, `space-y-200`. The number is the `--mt-space-*` key (25 = 2px, 50 = 4px, 75 = 6px,
  100 = 8px, 125 = 10px, 150 = 12px, 175 = 14px, 200 = 16px, 250 = 20px, 300 = 24px, 350 = 28px, 400 = 32px,
  450 = 36px, 500 = 40px, 600 = 48px, 700 = 56px, 800 = 64px, 1000 = 80px, 1200 = 96px, 1400 = 112px, 1600 = 128px).
  **Never write Tailwind's numeric steps** (`p-6`, `gap-3`): `tailwind.config.ts` replaces Tailwind's scales, so they
  generate no CSS and `npm run lint` fails on them (see **Tokens only** below). `px` is the default hairline token
  (`-mb-px` overlaps a border by exactly its width).
- **Sizes** — never Tailwind's size scale (`w-64`, `max-w-2xl`) or a bracketed size. Use, by role:
  - icons: `size-icon-sm|md|lg` (16/20/24px); controls: `h-control-sm|md|lg`; tappable rows: `min-h-touch-target` (44px);
  - other small fixed sizes (dots, avatars, plates, 128px or less): the space steps, same number = same px (`h-100 w-100`, `size-1000`);
  - text columns: `max-w-measure-narrow|measure|measure-wide` (36/42/48rem), case-study copy `max-w-measure-lead|prose` (60/68ch);
    page width: `max-w-container(-narrow|-wide)`;
  - two-column grids: `grid-cols-<column>-start|end` (`nav`, `heading`, `sidebar`, `sidebar-wide`, `aside`, `panel`,
    `media`, `inspector`, `controls`, `list`), e.g. `lg:grid-cols-media-end`; panel heights: `min-h-panel-sm`…`-4xl`;
  - artwork frames: `w-phone-2xs`…`-2xl`, `w-brand-mark(-wide|-compact|-compact-wide)`, `w-prototype(-wide)`,
    `max-w-logo(-wide)`, `max-h-logo`, `max-w-letter-cube`; a short accent rule: `h-rule` (3px);
  - sizes a component owns come from its component tokens: `max-w-dialog` (and `-sm|-md|-xl|-2xl`), `max-w-tooltip`, `w-toast-viewport`,
    `min-w-menu`, `max-h-listbox`, `min-h-textarea`, `w-side-nav`, `w-switch-track`, `max-h-code-block(-tall)`,
    `border-control`, `backdrop-blur-dialog`.
  - documentation pages (/design-system, the sandbox, how-this-was-built) use the `docs` group:
    `w-docs-field(-narrow)`, `max-w-docs-panel-xs`…`-xl`, `w-docs-select-sm|md`, `max-w-docs-thumb-sm|md`,
    `min-h-docs-stage(-tall)`, `h-docs-figure`, `h-docs-editor`, `max-w-docs-viewport-phone|tablet`,
    `max-w-docs-error`, `max-h-docs-error`, `max-w-docs-status`, `max-h-docs-command-list`. Demo snippets use them
    too, so the live demo and its code stay identical.
  Values live in `packages/tokens/src/semantic/layout.json` and `component/*.json`. Viewport-relative sizes
  (`h-[72dvh]`, `max-w-[100vw]`) are allowed; a fixed offset inside them uses a token:
  `max-h-[calc(100dvh-theme(spacing.400))]`, or `var(--mt-layout-offset-*)` for space other UI takes up.
- **`cn()` and tailwind-merge** — `lib/utils.ts` loads the class groups generated by `@mt/tokens/tw-merge`, so named
  keys merge correctly (without them `border-control` is read as a colour and dropped). Never hand-edit that list;
  a new preset key is picked up when tokens rebuild.
- **Radius** — `rounded-control` / `-field` / `-card` / `-container` / `-dialog` / `-pill`; `rounded-inline` (4px:
  inline code, links in running text) and `rounded-mark` (2px: small square marks).
- **Borders** — `border` / `border-b` / `divide-y` / `ring` are the default hairline token; `border-strong` (2px),
  `border-control` (1.5px). Never `border-2` / `border-l-4`. There is no accent-bar width (removed Dec 2026):
  the owner rules out side accent stripes (see `.impeccable.md` → Avoid); toasts and alerts show status with an icon.
- **Shadow** — `shadow-surface` / `-raised` / `-overlay` / `-modal` (elevation scale).
- **Blur and underline** — `backdrop-blur-chrome` (sticky bars), `-control` (buttons over artwork), `-dialog`;
  `underline-offset-25` / `-50` (space steps, 2/4px). The dialog overlay is `bg-overlay-scrim`.
- **Tokens only (enforced)** — `tailwind.config.ts` replaces Tailwind's spacing, max-width, font-size, radius,
  border-width, shadow, colour, blur, ring-width, underline-offset, duration, delay, easing and animation scales;
  the preset adds the token steps back.
  `npm run lint` then fails on any class that doesn't generate (`tailwindcss/no-custom-classname`) and on a bracket
  value holding a raw length, duration or colour (`mt/no-raw-arbitrary-value`, defined in `eslint.config.mjs`).
  A class kept in a plain string constant isn't linted, so prefer writing classes inside `className`/`cn()`.
  Third-party classes go in the plugin `whitelist` (today only `material-symbols-outlined`). In JS, lint also fails on
  a numeric `duration` / `delay` / spring value, a timing prop (`duration={4000}`, `delayDuration={200}`) or a
  `setTimeout` wait; `0` (off) is allowed.
- **Motion** — durations `duration-fast` (75ms) / `-quick` (150) / `-normal` (250) / `-slow` (400); easing
  `ease-standard` / `-emphasized`; delays `delay-linger` (500, a hint staying after hover), `-tooltip`, `-debounce`. A bare `transition-*` class gets `quick` + `standard`. `animate-spin` / `animate-pulse` run on
  `motion.loop`. JS reads raw milliseconds from `@mt/tokens/motion`: `motion.duration`, `motion.delay`,
  `motion.dwell` (`confirmation` 2s for "Copied", `toast` 4s), `motion.loop`, `motion.easing`; divide by 1000 for
  Framer Motion. Springs take `visualDuration` from a duration token with `bounce: 0` (the header highlight).
  `TooltipProvider` defaults to the tooltip delay. The only literal left is the `0.01ms` in the reduced-motion rule
  in `globals.css`, which keeps `transitionend` events firing.

`/design-system` renders all of the above **live** from `@mt/tokens/metadata`, so it can't drift
out of sync with the real system.

## Folder structure

```
app/                        Routes (App Router)
  page.tsx                  Home (bento hero, teams strip, three work bands, what I bring, contact)
  case-studies/page.tsx     Case study index (filterable grid)
  case-studies/[slug]/      Dynamic case study route, statically generated
  design-system/page.tsx    Live token + component documentation (reads @mt/tokens/metadata)
  design-system/sandbox/    Live component editor (edit an example, see it render, copy or download it)
  about/page.tsx
  contact/page.tsx
  how-this-was-built/page.tsx
  layout.tsx                Root layout: fonts, data-brand, ThemeProvider, @mt/tokens/css, chrome
  globals.css               Base styles + .focus-ring utility (colors come from @mt, not here)

components/
  ui/                       Design-system primitives (48, Radix + cva):
                             actions: Button, ButtonGroup, IconButton, Toolbar, SegmentedControl
                             forms: Input, SearchField, Select, Combobox, Checkbox, Radio, Switch, Slider,
                               DatePicker, FileUpload, FormField
                             feedback: Alert, Banner, Toast, Progress, Spinner, Skeleton, EmptyState
                             overlays: Dialog, Popover, Tooltip, DropdownMenu
                             navigation: NavLink, SideNav, Tabs, Breadcrumb, Pagination, Stepper, LinkList
                             display: Card, Tag, Badge, Avatar, Divider, SectionHeading, Icons, MaterialIcon
                             site: ThemeToggle, FrameLabel, ImagePlaceholder, ImageZoom, ThemedImage,
                               ImageModeToggle
  layout/                   Header, Footer, Container, Section
  sections/                 Page composites (Hero, TeamsStrip, WorkBand, WhatIBring, ContactBand, ToolsGrid,
                             ProjectCard, ProjectGrid, CaseStudyTemplate, project-media, ComparePhone,
                             PrototypeEmbed, ContactForm, BrandStory, LocalTime,
                             BrandMark — the interactive 3D Morse-wireframe hero mark)
  design-system/            Sections for the /design-system page (color/type/spacing/component)
  how-it-was-built/         PromptPanel + CopyButton for /how-this-was-built
  motion/                   PageTransition, SmoothScroll (Lenis, mounted once in layout)
  theme-provider.tsx        next-themes wrapper

lib/
  utils.ts                  cn() class-merge helper
  projects-data.ts          All case study content — the single place to edit project copy
  content.ts                Copy shared by pages (What I bring, employers, About tools + skills)
  site.ts                   Site settings: URL, email, CV path, time zone, SITE_ACCENT, BOOKING_URL, TURNSTILE_SITE_KEY
  contact.ts                Contact form field rules, shared by the form and the Pages Function
  image-mode.tsx            Per-image Match-site/Light/Dark context for case-study screenshots
  use-mounted.ts            useMounted(): false on the server/hydration, true after (theme-dependent UI)
  original-prompt.ts        Verbatim scaffolding prompt shown on /how-this-was-built

types/
  project.ts                CaseStudy and related types
```

Design tokens live **outside** this app, in `packages/tokens` (`@mt/tokens`).

Outside the app, at the monorepo root: `functions/` holds Cloudflare Pages Functions (every file there becomes a
route, so never put tests or helpers in it) and `tests/` holds their `node --test` tests (`npm test` from the root).

## Conventions

- **Editing project content**: change `lib/projects-data.ts` only — it drives the home work bands,
  the case-studies index, filter tags, and every `/case-studies/[slug]` page. The footer link row shows
  `websiteUrl` (live site or live prototype), `prototypeUrl` (labelled as a prototype) and `figmaFileUrl`
  ("View the Figma file", for a design file); `prototypeEmbedUrl` embeds a Figma prototype (`prototype-embed.tsx`). `featured: true` (keep it
  to three) puts a project on the home page and needs `band` (media + one `highlight`, which may only
  restate a fact the study makes). `tint` picks the screenshot panel colour; `contribution` adds the
  "What I did" list. Copy shared by pages (What I bring, employers) lives in `lib/content.ts`.
- **About page** (`app/about/page.tsx`): told as a career timeline (Dec 2026, direction C of the Figma "About — redesign
  directions" page). Opening: headline, the one-line summary, four facts and Download CV / Email me. An overview bar
  sizes the three chapters by how long they lasted and links to each. `CHAPTERS` (in the page) then runs oldest first
  on one spine: each has its years, story, roles (looked up by name in `EMPLOYERS`), one selected-work block (no card,
  since only a case-study link is clickable) and, in chapter 3, the QA engineer's line as plain large type. A hollow
  "Next" chapter holds What I'm looking for. Tools and Personal close the page. Every fact comes from the owner or
  their CV; nothing is invented.
- **About → Tools I use / Skills**: `DAILY_TOOLS` (the short "Every day" row, chosen by the owner) is shown first; the full `TOOL_GROUPS` and `SKILLS` in `lib/content.ts` sit behind a "Show all"
  disclosure, rendered by `ToolsGrid` (static, grouped; it replaced the marquee once the list grew past ~20). A tool's `icon`
  is a `<symbol id>` in `public/tool-logos.svg` (Simple Icons paths, CC0); use `mark` (a short
  monogram) when no logo is available. Only list tools the owner actually uses.
- **Page structure**: Home = `Hero` (bento) → `TeamsStrip` → `WorkBand`s → `WhatIBring` → `ContactBand`.
  Every case study ends with `ContactBand`, then Next case study (wraps to the first) and All work.
  Screenshot framing: `components/sections/project-media.tsx` (`PhoneShot`, `BrowserShot`,
  `MediaPanel`) with a decorative `FrameLabel`. Card-wide links put the link on the title and stretch
  it with `after:absolute after:inset-0` (never an `aria-label` that differs from the visible text).
- **Screenshot theme switch (case studies)**: any case-study image with both a light and a dark file (`cover`+`coverDark`,
  `image`+`imageDark`) gets its own Match site / Light / Dark switch in the top-right corner (`ImageModeScope` in
  `components/ui/image-mode-toggle.tsx`, wired in `case-study-template.tsx`). An image with only one file gets no switch.
  **The default (`Match site`) follows the site's header light/dark toggle**; the default is
  `DEFAULT_IMAGE_MODE` in `lib/image-mode.tsx`. The enlarged view follows the same choice. The choice is per image and
  isn't saved. Outside a scope (home page, cards), `ThemedImage` still follows the site theme. A `FrameLabel` beside the
  switch truncates with "…" so they never overlap.
- **Before/after slider** (`components/sections/compare-phone.tsx`): give a portrait process step `compareWith` (the
  redesigned screen, same size as `image`) and the step shows one phone with a divider to drag: before on the left,
  after on the right, starting in the middle, with Before/After tags under it. Mouse drag, touch drag or tap (vertical
  swipes still scroll), and the keyboard (the handle is a `role="slider"`: arrows 5%, Page Up/Down 25%, Home/End).
  No animation, both alt texts always present. Used on Autosweep step 01. Not on the home page: the whole work band
  is one link, and a slider inside a link is a second, conflicting control.
- **Contact form** (`components/sections/contact-form.tsx` on `/contact`): posts JSON to `/api/contact`, the Pages
  Function in `functions/api/contact.ts`, which verifies a Cloudflare Turnstile token,
  then sends the message through Resend to `EMAIL`, from `contact@merneldesign.dev`, with the visitor as reply-to.
  Field rules live once in `lib/contact.ts` and run in both places; change limits or wording there. The form only
  renders when `TURNSTILE_SITE_KEY` in `lib/site.ts` is set; empty keeps the page as plain contact cards. The secrets
  `RESEND_API_KEY` and `TURNSTILE_SECRET_KEY` live only in the Pages project's settings, never in the repo. Status
  shows in a plain box with an icon (no tinted or striped edges). Fields: name, email, message (required), an
  optional company (in the email's subject and body when given), and a required "What's this about?" dropdown (the
  shared `Select`). Its options, the email subject each one starts and the hint each shows under Message live in
  `CONTACT_PURPOSES` in `lib/contact.ts`; the server accepts only those values, and treats a request with no purpose
  (a page loaded before the field existed) as "Something else". A successful send keeps the form, cleared, with the
  confirmation underneath; a failed send keeps what was typed and offers the email address. A hidden trap field (`botcheck`, not rendered) never blocks a send by itself, because browser
  autofill once filled the old `company` trap and real messages were silently dropped; it only makes a failed Turnstile
  check look like success to the bot. Check the function with `npx tsc -p functions` and `npm test`.
- **Book a call**: set `BOOKING_URL` in `lib/site.ts` to the Google Calendar booking page link. It adds a
  "Video call" card on Contact and a "Book a call" button in `ContactBand` (two rows of buttons on wide
  screens). Empty hides both. It's a link out to Google's page, not an embed.
- **/design-system demos**: every `<Demo title="…">` in `components/design-system/component-library.tsx` is a card with
  Preview and Code tabs and a link to the sandbox. The Code tab shows `DEMO_SNIPPETS[title]` from `demo-snippets.ts`:
  a complete TSX module whose `export default function Example()` renders the example. The same text runs in the
  sandbox and downloads as `<Title>Example.tsx`; a demo without a snippet shows the preview only. Titles must match
  `component-toc.ts`, which also drives the scroll-spy sidebar, the sticky mobile "On this page" bar and the ⌘K / Ctrl K
  search (`design-system-nav.tsx`). Search also copies semantic tokens; `page.tsx` builds that list at build time so the
  browser never loads the full metadata file.
- **/design-system extras**: the page opens with `overview.tsx` (figures counted at build time in `page.tsx`, plus a
  card per section with an `inert` mini preview). Each demo card has a light/dark flip for its preview (sets
  `data-theme` on the stage only). Button, Badge, Inline alert, Form field and Tag also get a **Playground** tab from
  `playgrounds.tsx`: a list of controls, a `render` and a `code` function that must stay in step with each other.
  Colour ramps and the semantic table copy on click (`copy-swatch.tsx`, confirmed by a toast).
- **Sandbox** (`/design-system/sandbox?example=<slug>`, `components/design-system/sandbox/`): a live editor. `compile.ts`
  lazy-loads `sucrase` to turn the TSX into JS in the browser; imports resolve only against `registry.ts` (React, `cn`,
  every `components/ui` module and a curated set of Lucide icons; add an icon there to make it importable). Check
  every snippet still runs after changing a component's API. The preview pane always sets its own `data-theme` (resolving
  "Site" to the site theme) plus `data-accent`; portalled content (dialogs, menus, toasts) still follows the site theme.
- **MT Design tab** (`mt-design-overview.tsx`): facts and the brand comparison come from `@mt/tokens` metadata at build
  time; `mt-theme-explorer.tsx` re-themes a sample screen by setting `data-brand` + `data-theme` + `data-accent` on its
  own element. **Any scoped preview must set `data-theme` on the same element as `data-brand`/`data-accent`**: the
  `[data-theme]` rule is what re-reads the brand values there. Only colour re-resolves that way; radius and fonts are
  computed once at the page root, which is why the explorer shows them in a table. Figma pages open at their own width in a
  scrolling dialog (`figma-page-zoom.tsx`); `ZoomableImage` fits to the screen, which shrinks tall text pages.
- **Source downloads**: `scripts/copy-ui-source.mjs` (run by `predev` and `prebuild`) copies `components/ui/*.tsx` and
  `lib/utils.ts` into `public/source/` (git-ignored). `SourceLinks` lists the files an example imports.
- **Placeholders**: mark anything to be replaced with a visible `[REPLACE]` prefix in the rendered
  text, not just a code comment.
- **Images**: `components/ui/image-placeholder.tsx` renders a labeled box; swap each
  `<ImagePlaceholder />` for `next/image` when you have real assets, with a real `alt`.
- **Link-preview image** (Open Graph): `app/opengraph-image.tsx` draws one image for every page at build time. Its
  fonts are the TTF files in `assets/fonts/` (the renderer can't use the `next/font` web fonts). The static export
  writes it as `/opengraph-image` with no extension, so `public/_headers` tells Cloudflare it is a PNG; keep that rule
  if you move or rename the image.
- **Components**: variant/size APIs use `class-variance-authority` (see `button.tsx`, `tag.tsx`).
  Add variants there, not ad hoc `className` strings. Form fields flag errors with
  `aria-invalid` — the Input's `aria-invalid:*` classes plus the `.focus-ring[aria-invalid]`
  rule in `globals.css` give the red border/ring/surface (see `input.tsx`).
- **Dark mode**: use semantic classes; never a component-level `dark:` color override.
- **Motion**: keep it purposeful. There are no scroll reveals or entrance animations (removed Dec 2026 as
  decorative); motion answers an interaction. Use the `duration-*`/`ease-*` tokens; drive Framer Motion from `@mt/tokens/motion`. All motion respects
  `prefers-reduced-motion` (globally in `globals.css` and per-component `useReducedMotion()`).
- **Smooth scroll**: `components/motion/smooth-scroll.tsx` runs Lenis for wheel and trackpad scrolling (phones keep
  native touch). It is off under reduced motion, pauses while a Radix dialog locks the page (`body[data-scroll-locked]`),
  and leaves panels that scroll on their own alone (`allowNestedScroll`). Same-page `#` links glide but still update the
  URL and move focus; give anchor targets `scroll-mt-*` so they clear the sticky header (Lenis reads it). Scroll
  positions should come from `window.scrollY`/`useScroll`, which Lenis keeps accurate; don't scroll with CSS smoothing.
- **Next.js 16 / React 19** (upgraded Nov 2026 for security advisories): route `params` are a Promise, so
  `await params` in pages and `generateMetadata` (a plain `params.slug` is undefined and every case study 404s).
  Lint is `npm run lint` → `eslint .` with `eslint.config.mjs` (flat config; `next lint` no longer exists).
  Don't `setState` inside `useEffect` (the React hooks rule fails the lint): for "only after hydration"
  use `useMounted()` from `lib/use-mounted.ts`; to reset state when a value changes, compare it during render.
- **Scroll restore check**: `npm run test:scroll` (after `npm run build`) runs `scripts/check-scroll-restore.mjs`:
  scroll `/case-studies`, click a card, press Back, in light/dark with and without reduced motion. It clicks the
  card by position on purpose; `locator.click()` scrolls the title into view first and fakes a 256 px restore.
- **Accessibility**: every focusable element uses the shared `.focus-ring` utility (in
  `globals.css`) instead of the browser default outline. The ring follows the element's own radius;
  don't add a `border-radius` to `.focus-ring`.
