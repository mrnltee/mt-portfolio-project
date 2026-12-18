import type { ReactNode } from "react";
import { Bell, Heart, Home, Search, Settings } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tag } from "@/components/ui/tag";
import { COMPONENT_TOC, slugify } from "./component-toc";

const dot = (cssVar: string) => (
  <span key={cssVar} className="h-350 w-350 rounded-pill border border-border-default" style={{ backgroundColor: `var(${cssVar})` }} />
);

/** Small, non-interactive previews of each section. `inert` keeps their controls out of the tab order. */
const MINI: Record<string, ReactNode> = {
  colors: (
    <div className="flex -space-x-75">
      {[
        "--mt-color-action-primary",
        "--mt-color-text-primary",
        "--mt-color-feedback-success",
        "--mt-color-feedback-warning",
        "--mt-color-feedback-error",
        "--mt-color-feedback-info",
      ].map(dot)}
    </div>
  ),
  typography: (
    <div className="flex items-baseline gap-150 text-text-primary">
      <span className="font-display text-h1 font-bold">Aa</span>
      <span className="font-sans text-body">Aa</span>
      <span className="font-mono text-caption">Aa</span>
    </div>
  ),
  spacing: (
    <div className="flex w-full max-w-docs-thumb-sm flex-col gap-75">
      {["w-1/4", "w-2/5", "w-3/5", "w-4/5", "w-full"].map((w) => (
        <span key={w} className={`h-75 rounded-pill bg-action-primary ${w}`} />
      ))}
    </div>
  ),
  "buttons-actions": (
    <div className="flex gap-100">
      <Button size="sm">Save</Button>
      <Button size="sm" variant="secondary">
        Cancel
      </Button>
    </div>
  ),
  "input-form-controls": <Input placeholder="you@company.com" className="max-w-docs-thumb-md py-75 text-body-sm" tabIndex={-1} />,
  navigation: (
    <div className="flex gap-200 border-b border-border-default text-body-sm font-medium">
      <span className="-mb-px border-b-strong border-action-primary pb-75 text-text-primary">Overview</span>
      <span className="pb-75 text-text-secondary">Specs</span>
      <span className="pb-75 text-text-secondary">Reviews</span>
    </div>
  ),
  "feedback-status": (
    <div className="flex flex-wrap gap-75">
      <Badge variant="success">Live</Badge>
      <Badge variant="warning">Review</Badge>
      <Badge variant="error">Failed</Badge>
    </div>
  ),
  "content-layout": (
    <div className="flex gap-100">
      <Tag variant="accent">Fintech</Tag>
      <Tag>Mobile</Tag>
    </div>
  ),
  iconography: (
    <div className="flex gap-150 text-text-primary">
      {[Home, Search, Bell, Heart, Settings].map((Icon, i) => (
        <Icon key={i} className="size-icon-md" />
      ))}
    </div>
  ),
};

const FOUNDATION_CARDS = [
  { id: "colors", title: "Color", meta: "Primitives → semantic roles", blurb: "Ramps, roles and every light / dark value." },
  { id: "typography", title: "Typography", meta: "Type roles", blurb: "Every text style at its real size." },
  { id: "spacing", title: "Spacing & grid", meta: "Space · radius · elevation", blurb: "The scales that set rhythm and depth." },
];

const CATEGORY_BLURB: Record<string, string> = {
  "Buttons & actions": "Buttons, menus and toolbars for getting things done.",
  "Input & form controls": "Fields, pickers and toggles, with error states built in.",
  Navigation: "Ways to move around: tabs, breadcrumbs, steps and more.",
  "Feedback & status": "Alerts, toasts, loading states and dialogs.",
  "Content & layout": "Cards and tags for grouping and labelling.",
  Iconography: "The two icon sets the system draws from.",
};

function OverviewCard({ id, title, meta, blurb }: { id: string; title: string; meta: string; blurb: string }) {
  return (
    <li className="group relative flex flex-col overflow-hidden rounded-card border border-border-default bg-background-surface shadow-surface transition duration-normal ease-standard hover:-translate-y-25 hover:border-border-strong hover:shadow-raised">
      <div inert aria-hidden="true" className="ds-preview-stage flex h-1200 items-center justify-center border-b border-border-default px-250">
        {MINI[id]}
      </div>
      <div className="flex flex-1 flex-col p-200">
        <a
          href={`#${id}`}
          className="focus-ring rounded-control font-display text-body font-semibold text-text-primary after:absolute after:inset-0 group-hover:text-action-primary"
        >
          {title}
        </a>
        <p className="mt-25 text-caption text-text-tertiary">{meta}</p>
        <p className="mt-100 text-body-sm text-text-secondary">{blurb}</p>
      </div>
    </li>
  );
}

/**
 * The top of the Portfolio UI tab: the system in figures, then a card per section with a live
 * mini preview. Each card jumps to its section.
 */
export function DesignSystemOverview({ stats }: { stats: { value: string; label: string }[] }) {
  return (
    <section aria-labelledby="overview-heading">
      <h2 id="overview-heading" className="sr-only">
        Overview
      </h2>
      <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-card border border-border-default bg-border-default sm:grid-cols-3 lg:grid-cols-6">
        {stats.map((s) => (
          <div key={s.label} className="flex flex-col bg-background-surface px-200 py-150">
            <dt className="order-2 text-caption text-text-secondary">{s.label}</dt>
            <dd className="order-1 font-display text-h3 font-bold text-text-primary">{s.value}</dd>
          </div>
        ))}
      </dl>

      <ul className="mt-300 grid grid-cols-1 gap-200 sm:grid-cols-2 xl:grid-cols-3">
        {FOUNDATION_CARDS.map((c) => (
          <OverviewCard key={c.id} {...c} />
        ))}
        {COMPONENT_TOC.map((cat) => (
          <OverviewCard
            key={cat.title}
            id={slugify(cat.title)}
            title={cat.title}
            meta={`${cat.items.length} components`}
            blurb={CATEGORY_BLURB[cat.title] ?? ""}
          />
        ))}
      </ul>
    </section>
  );
}
