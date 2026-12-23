# Handover — for the next AI agent (any platform)

Written 26 Nov 2026 (last updated 23 Dec 2026, through #55) so another AI agent (or person) can review this repo and carry on with a
**refactor**. The owner is a product designer; work with them through plain-language summaries
and screenshots, not only diffs.

Read in this order:

1. This file: current state, rules, where to start.
2. [`apps/portfolio/CLAUDE.md`](apps/portfolio/CLAUDE.md): the full conventions for the app. It is
   named for Claude, but it applies to every agent. Treat it as binding.
3. [`packages/tokens/README.md`](packages/tokens/README.md): the token pipeline.

---

## 1. What this repo is

An npm-workspaces monorepo (Node ≥ 24, see `.nvmrc`) with two parts:

| Path | Package | What it is |
| --- | --- | --- |
| `packages/tokens` | `@mt/tokens` | The **MT Design System** tokens: DTCG 2025.10 JSON, built with Style Dictionary into CSS variables, TS, a Tailwind preset, Figma Variable payloads and `metadata.json`. Multi-brand (a/b/c) × light/dark, plus a runtime **accent** overlay. |
| `apps/portfolio` | `mernel-portfolio` | The owner's product-design portfolio: Next.js 16 (App Router), React 19, Tailwind 3, Framer Motion, Radix, Lenis. **Static export** to `out/`, hosted on Cloudflare Pages (every push to `main` deploys). |

The data flows one way: `packages/tokens/src/**` → build → `@mt/tokens` → the portfolio. The
portfolio never defines its own design values.

`apps/em-tee` holds the finished pages of **em-tee-solutions.merneldesign.dev** (the em-tee design system, with the
owner's services page at `/services` and a case study at `/case-study`): plain HTML,
no build step. It deploys as its own Cloudflare Pages project with root directory `apps/em-tee`, no build command and output
directory `.`. The files are generated from `em-tee-design-system/` (`python3 build.py em-tee`, output
`built/em-tee-site`), so change the source, build, and replace the folder instead of editing it.
The Pages project is `em-tee-solutions`. `EM_TEE_LIVE` in `apps/portfolio/lib/site.ts` shows or hides the links to it.

## 2. Baseline health (checked 23 Dec 2026, on `ae87fd8`)

| Check | Command (from the repo root) | Result |
| --- | --- | --- |
| Install | `npm ci` | ✅ |
| Token validation | `npm run validate` | ✅ 1031 tokens, 61 files, 6 permutations, 36 overlay variants; WCAG AA holds |
| Typecheck | `cd apps/portfolio && npx tsc --noEmit` | ✅ no errors |
| Lint | `cd apps/portfolio && npm run lint` | ✅ no warnings |
| Static build | `npm run portfolio:build` | ✅ all routes, nine case studies |
| Pages Function tests | `npm test` | ✅ 41 pass |
| Scroll-restore e2e | `npm run portfolio:test:scroll` (after a build) | runs in CI (`.github/workflows/scroll-check.yml`) |

If the typecheck or build fails on a file under `out/source/` or `public/source/`, those are old generated copies of
`components/ui` from an earlier build. Delete `apps/portfolio/out` and build again; they are git-ignored.

**A refactor must leave every row green.** Run all of them before you call the work done.

## 3. Non-negotiable rules (summary of CLAUDE.md)

- **No hardcoded design values** in components: no hex, no px sizes, no durations. Use token
  classes (`bg-background-surface`, `text-body-sm`, `rounded-card`, `duration-normal`, …) or the
  `--mt-*` variables. To change a value, edit `packages/tokens/src/**` and rebuild. Never edit
  `packages/tokens/build/`, which is generated and git-ignored.
- **Semantic over primitive colours.** Primitive ramps (`bg-green-500`, `bg-burnt-orange-500`) only
  for one-off decoration, and never an accent ramp in a component.
- **No component-level `dark:` colour overrides.** Theme switching runs through `data-theme` and the
  semantic variables.
- **Variants go through `class-variance-authority`** (see `components/ui/button.tsx`, `tag.tsx`), not
  ad-hoc `className` strings.
- **Content lives in data files.** Case studies are in `lib/projects-data.ts` (keep exactly three
  `featured: true`). Shared copy is in `lib/content.ts`. Site settings (URL, email, `SITE_ACCENT`,
  `BOOKING_URL`, `TURNSTILE_SITE_KEY`) are in `lib/site.ts`.
- **Next 16 / React 19 gotchas:** route `params` is a Promise (`await params`, or every case study
  404s). Don't `setState` in `useEffect`; use `useMounted()` from `lib/use-mounted.ts`.
- **Accessibility:** every focusable element uses `.focus-ring`. All motion respects
  `prefers-reduced-motion`. Card-wide links stretch the title link and use no differing
  `aria-label`.
- **Scroll:** Lenis owns wheel scrolling (`components/motion/smooth-scroll.tsx`). Don't add CSS
  `scroll-behavior: smooth`, and give anchor targets `scroll-mt-*`.
- **Static export only:** no server actions, Next API routes or on-demand image optimisation
  (`images.unoptimized`). The one server-side piece is the contact form's Cloudflare Pages Function in
  `functions/api/contact.ts` (repo root; tests in `tests/`, run with `npm test`).

## 4. Map of the code

```
packages/tokens/
  src/primitive|brand|semantic|component|accent/*.json   DTCG source (edit here)
  resolver/manifest.json + resolve.ts                    brand × theme composition, overlays
  scripts/build.ts, build-consumer.ts, validate.ts       build + 11 validation checks (incl. WCAG)
apps/portfolio/
  app/                 routes: home, about, contact, case-studies (+ [slug]), design-system, how-this-was-built
  components/ui/       48 design-system primitives (Radix + cva)
  components/sections/ page composites (Hero, WorkBand, CaseStudyTemplate, ProjectCard, BrandMark, …)
  components/design-system/  the live /design-system documentation page
  components/motion/   PageTransition, SmoothScroll
  lib/                 data + helpers (projects-data, content, site, utils, color, use-mounted)
  types/project.ts     CaseStudy types
  scripts/check-scroll-restore.mjs   Playwright e2e
```

## 5. Refactor candidates (observations, not decisions)

The owner has not yet set the scope of the refactor. **Agree the goal with them before you change
code.** These are what a quick review found, from most to least likely to be worth it:

1. **`components/design-system/component-library.tsx` (783 lines)** is the biggest file. It holds
   every demo for `/design-system` in one component, with local helpers (`Category`, `Demo`, `Field`,
   `ToastDemo`) and icon arrays. It could be split into one demo file per category, with the TOC in
   `component-toc.ts` kept in sync.
2. **`lib/projects-data.ts` (932 lines, nine studies)** holds all the case-study content in one array. It could be
   split into one file per study (e.g. `lib/projects/<slug>.ts`) with an index that keeps the order.
   The `CaseStudy` type in `types/project.ts` must stay the contract.
3. **`components/sections/case-study-template.tsx` (~330 lines)** could be broken into smaller
   section components.
4. **Hardcoded values: done and enforced (Dec 2026).** Spacing, sizes, radius, borders, shadow, colour and blur
   come from `@mt/tokens`; `tailwind.config.ts` replaces Tailwind's own scales and `npm run lint` fails on a class
   that doesn't generate or on a raw value in brackets (see "Tokens only" in `apps/portfolio/CLAUDE.md`). The dialog
   overlay now uses `overlay.scrim` (warm sand-900 at 50% in light, black 70% in dark). Motion is tokenised and
   enforced too (`motion.duration|delay|dwell|loop|easing`).
5. **No unused components found (checked Dec 2026).** An earlier note listed `BrandStory`, `CareerTimeline` and
   `LinkList` as possibly unused; all three are in use. `brand-mark.tsx` opens `BrandStoryDialog` (the "Why the box
   is empty" dialog behind the hero box), the About page renders `CareerTimeline`, and `LinkList` is a
   design-system primitive shown on /design-system and importable in the sandbox. Search for the file name
   (`brand-story`), not only the component name, before calling anything unused.
6. **The CLAUDE.md folder list for `components/ui/`**: done (Dec 2026). It now names all 48 primitives by group.
7. **Future package `@mt/react`** (noted in the root README): moving `components/ui/` into a
   workspace package. This is a large change. Only do it if the owner asks.

## 6. How to work in this repo

- **Branch and PR:** don't push to `main`, because it deploys to production. Work on a branch and
  open a **draft** PR. CI runs the build and the scroll check on every PR.
- **Small, verifiable steps:** one refactor theme per PR. A refactor should not change the UI.
  Compare screenshots of `/`, `/case-studies`, one case study, `/about`, `/contact` and
  `/design-system`, in light and dark, before and after.
- **Visual check:** `npm run portfolio:build && npx serve apps/portfolio/out`, or
  `npm run portfolio:dev`.
- **Token changes:** run `npm run validate` after every edit in `packages/tokens/src`.
- **Copy and content:** don't rewrite the owner's case-study wording or the "highlight" facts.
  Leave visible `[REPLACE]` markers for anything that needs their input.
- **Owner-only decisions:** which tools and skills are listed on About, which projects are
  featured, `SITE_ACCENT`, `BOOKING_URL`, `TURNSTILE_SITE_KEY`, and the Figma target (Phase 3 in the root README).

## 7. Recent history (newest first)

Each entry is one merged PR, or a few on the same subject. The longer entries are the ones a later agent most often needs.

- #55 This file and `apps/portfolio/CLAUDE.md` brought up to date through #51
- #54 Home page copy: hero and positioning reworded, the selected-work button jumps to `#selected-work` on the page,
  the closing `ContactBand` offers Send a message (to `/contact`), Book a call and Download CV (Email me and LinkedIn
  removed), and the teams strip shows the newest employer first. Small wording edits to the Autosweep and House of
  Retrievers summaries and highlights
- #53 Site review: Extractify moved first and rewritten in plain words (role "Sole product designer (title: UI/UX
  Designer)", visible `[REPLACE]` for real results), About intro reworded, and a **link-preview image**
  (`app/opengraph-image.tsx`, drawn at build time with the TTF fonts in `assets/fonts/`; `public/_headers` serves
  `/opengraph-image` as a PNG because the static export writes it without an extension)
- #52 em-tee: a "Checking the logo on everyday objects" step and a gallery of brand mockup photos
- #51 `BOOKING_URL` set (a 30-minute Google Meet booking page), which turns on the Video call card on `/contact` and
  Book a call in `ContactBand`; the screenshot switch's default became **Match site** (see #16)
- #50 About page told as a career timeline (three chapters on one spine, then a "Next" chapter; see CLAUDE.md → About page)
- #49 **em-tee dark screenshots**: the em-tee case study's cover and all eight figures now have a dark file
  (`<name>-dark.png` in `public/images/case-studies/em-tee-design-system/`), so each gets the Match site / Light / Dark switch;
  the design-system tab's em-tee overview uses them too. The website shots come from the em-tee pages' own dark theme. The
  two-brands pair is the Cards group of the built `_starter` and `em-tee` component pages at 582 CSS px wide and 1.2x, on
  each brand's divider colour (light) or canvas colour (dark); the light one was retaken the same way so the pair lines up.
  The logo board's dark version keeps the plum half and shows the white mark on the dark canvas (BRAND.md: white on dark).
- #48 Contact form: fixed a Turnstile verification race and a widget reset loop
- #47 em-tee: concept photo gallery on the brand overview
- #46 Extractify: screenshots retaken, Figma link moved to the renamed file
- #45 em-tee: system page aligned with the portfolio, logo in the header, brand mockups
- #44 **Extractly renamed Extractify** everywhere (routes, labels, About, demos). The old URL 301-redirects through
  `apps/portfolio/public/_redirects`. Links the live prototype (`extractify-case-study.merneldesign.dev`) and the Figma file
- #43, #42 Google Maps PH Tolls and em-tee copy trimmed to the case-study word limits
- #41, #40 em-tee design system source added (`em-tee-design-system/`, build with `python3 build.py em-tee`); the system
  page is the em-tee site's first page
- #39 **em-tee** case study, an em-tee tab on `/design-system` and the static site in `apps/em-tee` (see §1)
- #38 Google Maps PH Tolls refreshed from the cleaned-up Figma file: copy, all light/dark screenshots, a before/after
  slider on step 01, the Figma prototype embed (iOS/Android, seven flows) and the live prototype
  (`google-ph-tolls-case-study.merneldesign.dev`) as `websiteUrl`
- #37 MayBahaBa screenshots retaken after its UI overhaul
- #36 **Before/after slider** (`compare-phone.tsx`, a process step's `compareWith`), first used on Autosweep step 01
- #35 Shorter case studies and plainer copy; headings no longer leave an empty half column beside them
- #34, #33, #32, #31 Contact form: required "What's this about?" dropdown, optional company field, the form stays after a
  send, header button renamed "Let's talk", and the trap field can no longer drop a real message
- #30 **Contact form** on `/contact` that emails the owner through Resend, guarded by Cloudflare Turnstile and a honeypot.
  Files: `components/sections/contact-form.tsx`, `lib/contact.ts`, `functions/api/contact.ts`, `tests/`. Setup was done
  in Dec 2026 (domain verified, sending-only key, Turnstile widget, site key set). To redo it on a new account:
  1. Verify `merneldesign.dev` in Resend (added to the owner's account Dec 2026; approve the Cloudflare DNS link Resend
     gives, then wait for "Verified").
  2. In Resend, create an API key with **sending access** to `merneldesign.dev` only.
  3. In Cloudflare, create a **Turnstile** widget for `merneldesign.dev` (Managed mode).
  4. In the Pages project → Settings → Variables and Secrets, add `RESEND_API_KEY` and `TURNSTILE_SECRET_KEY` as
     encrypted secrets for Production (and Preview if wanted).
  5. Paste the Turnstile **site key** (public) into `TURNSTILE_SITE_KEY` in `lib/site.ts` and push.
- #29 Design context (`.impeccable.md`) and **tokens only**: spacing, sizes, radius, borders, shadow and motion onto
  `@mt/tokens`, enforced by lint (see §5 item 4)
- #27 `figmaFileUrl` on a case study: a "View the Figma file" link in the footer row, beside the website and prototype
  links. Use it for a design file; `prototypeUrl` is labelled as a prototype
- #26 **Google Maps PH Tolls** concept case study (toll estimates and Easytrip/Autosweep RFID readiness, TRB toll matrices)
- #25 E-Portal employee portal case study
- #24 About page: scannable opening, dated evidence, less repetition
- #23 `/design-system`: Preview/Code cards, search, sandbox, source downloads, playgrounds and the MT Design tab
- #22, #21, #20, #19, #18 Swirl Rewards Figma prototype embed (`prototype-embed.tsx`, `prototypeEmbedUrl`): flow picker,
  device-accurate phone frames, iOS/Android switch, Uptown BGC screenshots
- #17 Coffee Bean & Tea Leaf Swirl Rewards case study
- #16 Per-image **Match site / Light / Dark switch** on case-study screenshots that have both a light and a dark file
  (cover, Process figures, Solution gallery; the enlarged view follows it). Default (`Match site`) follows the site's
  header light/dark toggle (since #51).
  Files: `lib/image-mode.tsx`, `components/ui/image-mode-toggle.tsx`, `components/ui/themed-image.tsx`,
  `components/sections/case-study-template.tsx`; `FrameLabel` now truncates beside the switch.
  A screenshot with no dark file shows no switch; add an `imageDark`/`coverDark` file to give it one.
- #14 This handover file and `AGENTS.md`
- #13 Refreshed the House of Retrievers screenshots from the live site
- #12 House of Retrievers PH featured on the home page, replacing MayBahaBa
- #11, #10 Scroll-restore check (`test:scroll`) and its GitHub Actions workflow
- #9 Fixed a hydration mismatch (React #418) in `PageTransition` under reduced motion
- #8 Lenis smooth scrolling
- #7 Upgrade to Next.js 16 and React 19 (security advisories), plus the Book a call button
- #6 About page: grouped Tools I use and Skills
- #5 Portfolio redesign and the switchable accent (Burnt orange is the default)

## 8. Handover checklist for the receiving agent

- [ ] Read this file, `apps/portfolio/CLAUDE.md` and `packages/tokens/README.md`
- [ ] Run the baseline commands in §2 and confirm they're green
- [ ] Agree the refactor scope with the owner (see §5)
- [ ] Take "before" screenshots
- [ ] Make the changes in small PRs; keep every check green
- [ ] Take "after" screenshots; there should be no visual difference unless the owner asked for one
- [ ] Update `CLAUDE.md` and this file to match the new structure
