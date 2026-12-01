import metadata from "@mt/tokens/metadata";
import { overlays } from "@mt/tokens";
import {
  ArrowRight, ArrowUpRight, Boxes, Component, FileJson, Frame, Layers, Package, ShieldCheck, Wrench,
} from "lucide-react";
import { Container } from "@/components/layout/container";
import { ButtonLink } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { FigmaPageZoom } from "./figma-page-zoom";
import { MtThemeExplorer, type BrandRow } from "./mt-theme-explorer";

const FIGMA_URL =
  "https://www.figma.com/design/SPT1RGg952RBTxsnzJmUM2/MT-Design?node-id=0-1&t=BamXxuCBKYWUTQ5O-1";

const coverage = [
  {
    icon: Boxes,
    title: "Foundations",
    detail: "Colour, type, spacing, shape, elevation, layout, motion, iconography, and interaction.",
  },
  {
    icon: Component,
    title: "Components",
    detail: "A production-minded library with documented anatomy, states, density, and usage rules.",
  },
  {
    icon: Frame,
    title: "Patterns & templates",
    detail: "Forms, data tables, search, notifications, confirmation flows, and responsive app shells.",
  },
  {
    icon: ShieldCheck,
    title: "Accessibility",
    detail: "WCAG 2.2 AA guidance for contrast, focus, keyboard paths, targets, structure, and motion.",
  },
];

const previews = [
  {
    src: "/images/design-system/mt-design-readme.png",
    width: 616,
    height: 1568,
    alt: "MT Design read-me documentation with purpose, principles, conventions, contribution rules, and release guidance",
    title: "Read me",
    description: "The library documents how it should be inherited, changed, reviewed, and deprecated.",
  },
  {
    src: "/images/design-system/mt-design-color.png",
    width: 623,
    height: 1568,
    alt: "MT Design colour foundations showing primitive ramps, semantic roles, rules, and usage examples",
    title: "Semantic colour",
    description: "Brand-neutral surfaces, restrained accents, and feedback colours that keep their meaning in both themes.",
  },
  {
    src: "/images/design-system/mt-design-typography.png",
    width: 766,
    height: 1568,
    alt: "MT Design typography foundations showing font roles, type scale, specifications, and rules",
    title: "Purposeful type",
    description: "Inter carries product UI, Space Grotesk adds selective display contrast, and JetBrains Mono handles machine-readable content.",
  },
  {
    src: "/images/design-system/mt-design-template.png",
    width: 1440,
    height: 900,
    wide: true,
    alt: "MT Design desktop application shell with navigation, tabs, actions, and a data table",
    title: "System in use",
    description: "A responsive shell demonstrates how foundations and components compose into dense, calm operational software.",
  },
  {
    src: "/images/design-system/mt-design-accessibility.png",
    width: 479,
    height: 1568,
    alt: "MT Design accessibility documentation covering contrast, focus, keyboard use, targets, errors, and screen readers",
    title: "Accessibility as a baseline",
    description: "The library records testable decisions so teams can review a screen without rediscovering the standard each time.",
  },
];

/* ---------- Facts from @mt/tokens (counted at build time) ---------- */

interface MetaToken {
  path: string[];
  tier?: string;
  values: Record<string, string>;
}
const meta = metadata as { brands: string[]; themes: string[]; tokens: MetaToken[] };
const brandValue = (path: string) => {
  const t = meta.tokens.find((x) => x.tier === "brand" && x.path.join(".") === path);
  return { a: t?.values["a-light"] ?? "—", b: t?.values["b-light"] ?? "—", c: t?.values["c-light"] ?? "—" };
};

const BRAND_ROWS: BrandRow[] = [
  { label: "Accent", kind: "color", values: brandValue("brand.color.accent.500") },
  { label: "Neutral", kind: "color", values: brandValue("brand.color.neutral.500") },
  { label: "Control radius", kind: "radius", values: brandValue("brand.radius.md") },
  { label: "Display font", kind: "font", values: brandValue("brand.font.family.display") },
  { label: "Body font", kind: "font", values: brandValue("brand.font.family.body") },
  { label: "Mono font", kind: "font", values: brandValue("brand.font.family.mono") },
];

const FACTS = [
  { label: "Figma library", value: "v0.6.0" },
  { label: "Token format", value: "DTCG 2025.10" },
  { label: "Brands × themes", value: `${meta.brands.length} × ${meta.themes.length} = ${meta.brands.length * meta.themes.length} builds` },
  { label: "Accent overlays", value: `${overlays.accent.values.length}, switched at runtime` },
  { label: "Outputs", value: "CSS · TS · Tailwind · Figma" },
  { label: "Guardrails", value: "11 checks, incl. WCAG AA" },
];

const PIPELINE = [
  { icon: FileJson, title: "Source", detail: "DTCG JSON in four tiers: primitive, brand, semantic and component." },
  { icon: Layers, title: "Resolve", detail: "Three brands and two themes compose into six permutations. Accents switch at runtime." },
  { icon: Wrench, title: "Build", detail: "Style Dictionary writes every output from the same resolved tokens." },
  { icon: Package, title: "Ship", detail: "Products install @mt/tokens. This portfolio is one of them." },
];
const OUTPUTS = ["CSS variables", "TypeScript", "Tailwind preset", "Figma Variables"];

const SECTIONS = [
  { id: "mt-theme-model", label: "Theme model" },
  { id: "mt-pipeline", label: "Pipeline" },
  { id: "mt-coverage", label: "Coverage" },
  { id: "mt-principles", label: "Principles" },
  { id: "mt-figma", label: "Figma library" },
];

const sectionClass = "scroll-mt-32 border-t border-border-default py-12 sm:py-16";

export function MtDesignOverview() {
  return (
    <Container className="py-12 sm:py-16">
      <div className="grid gap-10 border-b border-border-default pb-12 lg:grid-cols-[minmax(0,1fr)_360px] lg:items-start">
        <div className="max-w-3xl">
          <p className="text-body-sm font-medium text-action-primary">MT Design · version 0.6.0</p>
          <h2 className="mt-3 max-w-2xl font-display text-h1 font-bold text-text-primary">
            A parent system for product teams, not a finished product skin.
          </h2>
          <p className="mt-5 max-w-2xl text-body-lg text-text-secondary">
            MT Design is a brand-neutral, inheritable design system for web, desktop, and mobile products. It gives
            each product shared foundations, a tokenised theme model, contribution rules, and a compact set of
            components without erasing product-specific decisions.
          </p>
          <ButtonLink href={FIGMA_URL} target="_blank" rel="noreferrer" className="mt-7" size="md">
            Open MT Design in Figma
            <ArrowUpRight aria-hidden="true" className="size-4" />
          </ButtonLink>
        </div>

        <aside aria-labelledby="mt-facts" className="rounded-card border border-border-default bg-background-surface p-5 shadow-surface">
          <h3 id="mt-facts" className="text-caption font-semibold uppercase tracking-wide text-text-tertiary">
            At a glance
          </h3>
          <dl className="mt-3 divide-y divide-border-default">
            {FACTS.map((f) => (
              <div key={f.label} className="flex items-baseline justify-between gap-4 py-2.5">
                <dt className="text-body-sm text-text-secondary">{f.label}</dt>
                <dd className="text-right text-body-sm font-medium text-text-primary">{f.value}</dd>
              </div>
            ))}
          </dl>
        </aside>
      </div>

      <nav aria-label="MT Design sections" className="flex flex-wrap gap-2 pt-6">
        {SECTIONS.map((sec) => (
          <a
            key={sec.id}
            href={`#${sec.id}`}
            className="focus-ring rounded-pill border border-border-default bg-background-surface px-3.5 py-1.5 text-body-sm font-medium text-text-secondary transition-colors duration-fast hover:border-border-strong hover:text-text-primary"
          >
            {sec.label}
          </a>
        ))}
      </nav>

      <section id="mt-theme-model" aria-labelledby="mt-theme-model-heading" className="scroll-mt-32 py-12 sm:py-16">
        <div className="max-w-2xl">
          <h3 id="mt-theme-model-heading" className="font-display text-h2 font-bold text-text-primary">
            One system, many products
          </h3>
          <p className="mt-3 text-body text-text-secondary">
            The same components, dressed by a different brand, theme or accent. Switch them below: this is live
            output from <code className="rounded bg-background-surface-subtle px-1.5 py-0.5 text-caption text-text-primary">@mt/tokens</code>,
            not a mock-up.
          </p>
        </div>
        <div className="mt-8">
          <MtThemeExplorer rows={BRAND_ROWS} />
        </div>
      </section>

      <section id="mt-pipeline" aria-labelledby="mt-pipeline-heading" className={sectionClass}>
        <div className="max-w-2xl">
          <h3 id="mt-pipeline-heading" className="font-display text-h2 font-bold text-text-primary">
            One source, every target
          </h3>
          <p className="mt-3 text-body text-text-secondary">
            Design values live in one place. Code and Figma are both generated from it, so neither drifts.
          </p>
        </div>
        <ol className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {PIPELINE.map(({ icon: Icon, title, detail }, i) => (
            <li key={title} className="relative rounded-card border border-border-default bg-background-surface p-5 shadow-surface">
              <div className="flex items-center justify-between">
                <span className="grid h-9 w-9 place-items-center rounded-control bg-action-accent-subtle text-action-on-accent-subtle">
                  <Icon aria-hidden="true" className="h-4 w-4" />
                </span>
                <span className="text-caption text-text-tertiary">{String(i + 1).padStart(2, "0")}</span>
              </div>
              <h4 className="mt-4 font-display text-h4 font-semibold text-text-primary">{title}</h4>
              <p className="mt-1.5 text-body-sm text-text-secondary">{detail}</p>
              {i < PIPELINE.length - 1 && (
                <ArrowRight
                  aria-hidden="true"
                  className="absolute -right-3.5 top-1/2 z-10 hidden h-7 w-7 -translate-y-1/2 rounded-pill border border-border-default bg-background-canvas p-1.5 text-text-tertiary lg:block"
                />
              )}
            </li>
          ))}
        </ol>
        <div className="mt-4 flex flex-col gap-3 rounded-card border border-border-default bg-background-surface p-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-body-sm font-medium text-text-primary">Outputs</span>
            {OUTPUTS.map((o) => (
              <span key={o} className="rounded-pill bg-background-surface-subtle px-2.5 py-1 font-mono text-caption text-text-secondary">
                {o}
              </span>
            ))}
          </div>
          <p className="flex items-start gap-2 text-body-sm text-text-secondary sm:max-w-md">
            <ShieldCheck aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-feedback-success" />
            Every build is checked: structure, references, tier rules, theme symmetry, and WCAG AA contrast for all
            36 accent variants.
          </p>
        </div>
      </section>

      <section id="mt-coverage" aria-labelledby="mt-design-coverage" className={sectionClass}>
        <div className="max-w-2xl">
          <h3 id="mt-design-coverage" className="font-display text-h2 font-bold text-text-primary">
            What the system covers
          </h3>
          <p className="mt-3 text-body text-text-secondary">
            The Figma library is organised as a working product-design toolkit, from decisions and variables through
            reusable screen structures.
          </p>
        </div>
        <div className="mt-8 grid gap-px overflow-hidden rounded-card border border-border-default bg-border-default sm:grid-cols-2 lg:grid-cols-4">
          {coverage.map(({ icon: Icon, title, detail }) => (
            <article key={title} className="bg-background-surface p-6">
              <Icon aria-hidden="true" className="size-5 text-action-primary" strokeWidth={1.75} />
              <h4 className="mt-5 font-display text-h4 font-semibold text-text-primary">{title}</h4>
              <p className="mt-2 text-body-sm text-text-secondary">{detail}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="mt-principles" aria-labelledby="mt-design-principles" className={sectionClass}>
        <div className="grid gap-8 lg:grid-cols-[280px_minmax(0,1fr)]">
          <div>
            <h3 id="mt-design-principles" className="font-display text-h2 font-bold text-text-primary">
              The decisions behind it
            </h3>
            <p className="mt-3 text-body text-text-secondary">
              Four constraints keep the system useful as it grows.
            </p>
          </div>
          <ol className="grid gap-6 sm:grid-cols-2">
            {[
              ["Calm by default", "Neutral surfaces carry the interface. Colour appears when it communicates action, selection, or feedback."],
              ["Hierarchy through craft", "Weight, spacing, contrast, and alignment establish order before decoration does."],
              ["Every state is designed", "Components are incomplete until hover, focus, disabled, loading, empty, and error states are resolved."],
              ["Dense without becoming cramped", "Compact layouts still preserve touch targets, keyboard access, and readable content."],
            ].map(([title, detail], index) => (
              <li key={title} className="border-t border-border-strong pt-4">
                <span className="text-caption text-text-tertiary">{String(index + 1).padStart(2, "0")}</span>
                <h4 className="mt-2 font-display text-h4 font-semibold text-text-primary">{title}</h4>
                <p className="mt-2 text-body-sm text-text-secondary">{detail}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="mt-figma" aria-labelledby="mt-design-previews" className={sectionClass}>
        <div className="max-w-2xl">
          <h3 id="mt-design-previews" className="font-display text-h2 font-bold text-text-primary">
            Inside the Figma library
          </h3>
          <p className="mt-3 text-body text-text-secondary">
            Selected pages from the current source document. The Figma file remains the editable source of truth.
          </p>
        </div>
        <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {previews.map((preview) => (
            <li
              key={preview.title}
              className={cn(
                "overflow-hidden rounded-card border border-border-default bg-background-surface shadow-surface",
                "wide" in preview && preview.wide && "lg:col-span-2",
              )}
            >
              {/* Click a page to read it at its own width. */}
              <FigmaPageZoom
                src={preview.src}
                alt={preview.alt}
                title={preview.title}
                width={preview.width}
                height={preview.height}
                className="h-72 border-b border-border-default bg-background-surface-subtle"
              />
              <div className="p-5">
                <h4 className="font-display text-h4 font-semibold text-text-primary">{preview.title}</h4>
                <p className="mt-2 text-body-sm text-text-secondary">{preview.description}</p>
              </div>
            </li>
          ))}
        </ul>
        <ButtonLink href={FIGMA_URL} target="_blank" rel="noreferrer" variant="secondary" size="sm" className="mt-8">
          Open the full library in Figma
          <ArrowUpRight aria-hidden="true" className="size-4" />
        </ButtonLink>
      </section>
    </Container>
  );
}
