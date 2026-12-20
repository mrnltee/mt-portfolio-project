import type { Metadata } from "next";
import Link from "next/link";
import { Section } from "@/components/layout/section";
import { Container } from "@/components/layout/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { ColorSection } from "@/components/design-system/color-section";
import { TypeSection } from "@/components/design-system/type-section";
import { SpacingSection } from "@/components/design-system/spacing-section";
import { ComponentLibrary } from "@/components/design-system/component-library";
import tokenMetadata from "@mt/tokens/metadata";
import { DesignSystemNav, type SearchToken } from "@/components/design-system/design-system-nav";
import { overlays } from "@mt/tokens";
import { COMPONENT_TOC } from "@/components/design-system/component-toc";
import { DesignSystemOverview } from "@/components/design-system/overview";
import { DesignSystemTabs } from "@/components/design-system/design-system-tabs";
import { EmTeeOverview } from "@/components/design-system/em-tee-overview";
import { MtDesignOverview } from "@/components/design-system/mt-design-overview";

export const metadata: Metadata = {
  title: "Design System — Mernel Tusoy",
  description: "The live token and component system this site is built on.",
};

interface MetaToken {
  name: string;
  path: string[];
  tier?: string;
  type?: string;
  cssVar: string;
}
const META_TOKENS = (tokenMetadata as { tokens: MetaToken[] }).tokens;

/** Semantic tokens for the page search. Built here, at build time, so the browser never loads the full metadata file. */
const SEARCH_TOKENS: SearchToken[] = META_TOKENS
  .filter((t) => t.tier === "semantic" && t.type)
  .map((t) => ({ name: t.name, cssVar: t.cssVar, type: t.type as string }));

/** The overview's figures, counted from the token metadata and the component list at build time. */
const STATS = [
  { value: String(COMPONENT_TOC.reduce((n, c) => n + c.items.length, 0)), label: "Components" },
  { value: String(SEARCH_TOKENS.length), label: "Semantic tokens" },
  { value: String(META_TOKENS.filter((t) => t.path[0] === "text" && t.path[2] === "font-size").length), label: "Type roles" },
  { value: String(overlays.accent.values.length), label: "Accent colours" },
  { value: "2", label: "Themes, light & dark" },
  { value: "AA", label: "WCAG contrast, checked every build" },
];

function PortfolioDesignSystem() {
  return (
    <Container className="py-600 sm:py-800 lg:grid lg:grid-cols-nav-start lg:gap-600">
        <DesignSystemNav tokens={SEARCH_TOKENS} />

        <div className="min-w-0 space-y-800">
          <DesignSystemOverview stats={STATS} />

          <section id="colors" aria-labelledby="colors-heading" className="scroll-mt-1600 border-t border-border-default pt-800">
            <h2 id="colors-heading" className="font-display text-h2 font-bold text-text-primary">
              Color
            </h2>
            <div className="mt-400">
              <ColorSection />
            </div>
          </section>

          <section id="typography" aria-labelledby="typography-heading" className="scroll-mt-1600 border-t border-border-default pt-800">
            <h2 id="typography-heading" className="font-display text-h2 font-bold text-text-primary">
              Typography
            </h2>
            <div className="mt-400">
              <TypeSection />
            </div>
          </section>

          <section id="spacing" aria-labelledby="spacing-heading" className="scroll-mt-1600 border-t border-border-default pt-800">
            <h2 id="spacing-heading" className="font-display text-h2 font-bold text-text-primary">
              Spacing &amp; grid
            </h2>
            <div className="mt-400">
              <SpacingSection />
            </div>
          </section>

          <section id="components" aria-labelledby="components-heading" className="scroll-mt-1600 border-t border-border-default pt-800">
            <h2 id="components-heading" className="font-display text-h2 font-bold text-text-primary">
              Components
            </h2>
            <p className="mt-150 max-w-measure text-body text-text-secondary">
              The component library this site runs on — grouped by category, each built on the same tokens and
              live-rendered from its real source file. Open a component’s Code tab to copy or download its example, or
              edit it live in the{" "}
              <Link href="/design-system/sandbox" className="focus-ring rounded-control font-medium text-text-link underline underline-offset-25">
                sandbox
              </Link>
              .
            </p>
            <div className="mt-300">
              <ComponentLibrary />
            </div>
          </section>
        </div>
    </Container>
  );
}

export default function DesignSystemPage() {
  return (
    <>
      <Section className="border-b border-border-default pb-500 pt-800 sm:pt-1000">
        <SectionHeading
          as="h1"
          eyebrow="Design systems"
          title="Systems that scale with the product"
          description="Compare the live system behind this portfolio with broader libraries designed for product teams. Each version keeps its own purpose, rules, and source of truth."
        />
      </Section>

      <DesignSystemTabs portfolioSystem={<PortfolioDesignSystem />} mtDesign={<MtDesignOverview />} emTee={<EmTeeOverview />} />
    </>
  );
}
