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

const sectionClass = "scroll-mt-1600 border-t border-border-default py-600 sm:py-800";

export function MtDesignOverview() {
  return (
    <Container className="py-600 sm:py-800">
      <div className="grid gap-500 border-b border-border-default pb-600 lg:grid-cols-inspector-end lg:items-start">
        <div className="max-w-measure-wide">
          <p className="text-body-sm font-medium text-action-primary">MT Design · version 0.6.0</p>
          <h2 className="mt-150 max-w-measure font-display text-h1 font-bold text-text-primary">
            A parent system for product teams, not a finished product skin.
          </h2>
          <p className="mt-250 max-w-measure text-body-lg text-text-secondary">
            MT Design is a brand-neutral, inheritable design system for web, desktop, and mobile products. It gives
            each product shared foundations, a tokenised theme model, contribution rules, and a compact set of
            components without erasing product-specific decisions.
          </p>
          <ButtonLink href={FIGMA_URL} target="_blank" rel="noreferrer" className="mt-350" size="md">
            Open MT Design in Figma
            <ArrowUpRight aria-hidden="true" className="size-icon-sm" />
          </ButtonLink>
        </div>

        <aside aria-labelledby="mt-facts" className="rounded-card border border-border-default bg-background-surface p-250 shadow-surface">
          <h3 id="mt-facts" className="text-caption font-semibold uppercase tracking-wide text-text-tertiary">
            At a glance
          </h3>
          <dl className="mt-150 divide-y divide-border-default">
            {FACTS.map((f) => (
              <div key={f.label} className="flex items-baseline justify-between gap-200 py-125">
                <dt className="text-body-sm text-text-secondary">{f.label}</dt>
                <dd className="text-right text-body-sm font-medium text-text-primary">{f.value}</dd>
              </div>
            ))}
          </dl>
        </aside>
      </div>

      <nav aria-label="MT Design sections" className="flex flex-wrap gap-100 pt-300">
        {SECTIONS.map((sec) => (
          <a
            key={sec.id}
            href={`#${sec.id}`}
            className="focus-ring rounded-pill border border-border-default bg-background-surface px-175 py-75 text-body-sm font-medium text-text-secondary transition-colors duration-fast hover:border-border-strong hover:text-text-primary"
          >
            {sec.label}
          </a>
        ))}
      </nav>

      <section id="mt-theme-model" aria-labelledby="mt-theme-model-heading" className="scroll-mt-1600 py-600 sm:py-800">
        <div className="max-w-measure">
          <h3 id="mt-theme-model-heading" className="font-display text-h2 font-bold text-text-primary">
            One system, many products
          </h3>
          <p className="mt-150 text-body text-text-secondary">
            The same components, dressed by a different brand, theme or accent. Switch them below: this is live
            output from <code className="rounded-inline bg-background-surface-subtle px-75 py-25 text-caption text-text-primary">@mt/tokens</code>,
            not a mock-up.
          </p>
        </div>
        <div className="mt-400">
          <MtThemeExplorer rows={BRAND_ROWS} />
        </div>
      </section>

      <section id="mt-pipeline" aria-labelledby="mt-pipeline-heading" className={sectionClass}>
        <div className="max-w-measure">
          <h3 id="mt-pipeline-heading" className="font-display text-h2 font-bold text-text-primary">
            One source, every target
          </h3>
          <p className="mt-150 text-body text-text-secondary">
            Design values live in one place. Code and Figma are both generated from it, so neither drifts.
          </p>
        </div>
        <ol className="mt-400 grid gap-200 md:grid-cols-2 lg:grid-cols-4">
          {PIPELINE.map(({ icon: Icon, title, detail }, i) => (
            <li key={title} className="relative rounded-card border border-border-default bg-background-surface p-250 shadow-surface">
              <div className="flex items-center justify-between">
                <span className="grid h-450 w-450 place-items-center rounded-control bg-action-accent-subtle text-action-on-accent-subtle">
                  <Icon aria-hidden="true" className="size-icon-sm" />
                </span>
                <span className="text-caption text-text-tertiary">{String(i + 1).padStart(2, "0")}</span>
              </div>
              <h4 className="mt-200 font-display text-h4 font-semibold text-text-primary">{title}</h4>
              <p className="mt-75 text-body-sm text-text-secondary">{detail}</p>
              {i < PIPELINE.length - 1 && (
                <ArrowRight
                  aria-hidden="true"
                  className="absolute -right-175 top-1/2 z-10 hidden h-350 w-350 -translate-y-1/2 rounded-pill border border-border-default bg-background-canvas p-75 text-text-tertiary lg:block"
                />
              )}
            </li>
          ))}
        </ol>
        <div className="mt-200 flex flex-col gap-150 rounded-card border border-border-default bg-background-surface p-200 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-100">
            <span className="text-body-sm font-medium text-text-primary">Outputs</span>
            {OUTPUTS.map((o) => (
              <span key={o} className="rounded-pill bg-background-surface-subtle px-125 py-50 font-mono text-caption text-text-secondary">
                {o}
              </span>
            ))}
          </div>
          <p className="flex items-start gap-100 text-body-sm text-text-secondary sm:max-w-docs-panel-md">
            <ShieldCheck aria-hidden="true" className="mt-25 size-icon-sm shrink-0 text-feedback-success" />
            Every build is checked: structure, references, tier rules, theme symmetry, and WCAG AA contrast for all
            36 accent variants.
          </p>
        </div>
      </section>

      <section id="mt-coverage" aria-labelledby="mt-design-coverage" className={sectionClass}>
        <div className="max-w-measure">
          <h3 id="mt-design-coverage" className="font-display text-h2 font-bold text-text-primary">
            What the system covers
          </h3>
          <p className="mt-150 text-body text-text-secondary">
            The Figma library is organised as a working product-design toolkit, from decisions and variables through
            reusable screen structures.
          </p>
        </div>
        <div className="mt-400 grid gap-px overflow-hidden rounded-card border border-border-default bg-border-default sm:grid-cols-2 lg:grid-cols-4">
          {coverage.map(({ icon: Icon, title, detail }) => (
            <article key={title} className="bg-background-surface p-300">
              <Icon aria-hidden="true" className="size-250 text-action-primary" strokeWidth={1.75} />
              <h4 className="mt-250 font-display text-h4 font-semibold text-text-primary">{title}</h4>
              <p className="mt-100 text-body-sm text-text-secondary">{detail}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="mt-principles" aria-labelledby="mt-design-principles" className={sectionClass}>
        <div className="grid gap-400 lg:grid-cols-heading-start">
          <div>
            <h3 id="mt-design-principles" className="font-display text-h2 font-bold text-text-primary">
              The decisions behind it
            </h3>
            <p className="mt-150 text-body text-text-secondary">
              Four constraints keep the system useful as it grows.
            </p>
          </div>
          <ol className="grid gap-300 sm:grid-cols-2">
            {[
              ["Calm by default", "Neutral surfaces carry the interface. Colour appears when it communicates action, selection, or feedback."],
              ["Hierarchy through craft", "Weight, spacing, contrast, and alignment establish order before decoration does."],
              ["Every state is designed", "Components are incomplete until hover, focus, disabled, loading, empty, and error states are resolved."],
              ["Dense without becoming cramped", "Compact layouts still preserve touch targets, keyboard access, and readable content."],
            ].map(([title, detail], index) => (
              <li key={title} className="border-t border-border-strong pt-200">
                <span className="text-caption text-text-tertiary">{String(index + 1).padStart(2, "0")}</span>
                <h4 className="mt-100 font-display text-h4 font-semibold text-text-primary">{title}</h4>
                <p className="mt-100 text-body-sm text-text-secondary">{detail}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="mt-figma" aria-labelledby="mt-design-previews" className={sectionClass}>
        <div className="max-w-measure">
          <h3 id="mt-design-previews" className="font-display text-h2 font-bold text-text-primary">
            Inside the Figma library
          </h3>
          <p className="mt-150 text-body text-text-secondary">
            Selected pages from the current source document. The Figma file remains the editable source of truth.
          </p>
        </div>
        <ul className="mt-400 grid gap-300 sm:grid-cols-2 lg:grid-cols-3">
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
                className="h-docs-figure border-b border-border-default bg-background-surface-subtle"
              />
              <div className="p-250">
                <h4 className="font-display text-h4 font-semibold text-text-primary">{preview.title}</h4>
                <p className="mt-100 text-body-sm text-text-secondary">{preview.description}</p>
              </div>
            </li>
          ))}
        </ul>
        <ButtonLink href={FIGMA_URL} target="_blank" rel="noreferrer" variant="secondary" size="sm" className="mt-400">
          Open the full library in Figma
          <ArrowUpRight aria-hidden="true" className="size-icon-sm" />
        </ButtonLink>
      </section>
    </Container>
  );
}
