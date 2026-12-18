"use client";

import { useState } from "react";
import { overlays } from "@mt/tokens";
import { Bell, FolderKanban, Home, Inbox, Plus, Settings } from "lucide-react";
import { Alert } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { SearchField } from "@/components/ui/search-field";
import { SegmentedControl } from "@/components/ui/segmented-control";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { cn } from "@/lib/utils";

type Brand = "a" | "b" | "c";
type Theme = "light" | "dark";

/** One row of the brand comparison, with a value per brand. Built on the server from @mt/tokens metadata. */
export interface BrandRow {
  label: string;
  kind: "color" | "radius" | "font";
  values: Record<Brand, string>;
}

const BRANDS: Brand[] = ["a", "b", "c"];
const ACCENTS = overlays.accent.values;
const titleCase = (s: string) => s.replace("-", " ").replace(/^./, (c) => c.toUpperCase());

const ROWS = [
  { name: "Quarterly report", owner: "Maria F.", status: <Badge variant="success">Active</Badge> },
  { name: "Vendor contracts", owner: "Priya N.", status: <Badge variant="warning">In review</Badge> },
  { name: "Brand guidelines", owner: "Sam O.", status: <Badge>Draft</Badge> },
];

/** A small product screen built from the real components, so the theme change is shown on real UI. */
function SampleApp() {
  const nav = [
    { icon: Home, label: "Home" },
    { icon: FolderKanban, label: "Projects", active: true },
    { icon: Inbox, label: "Inbox", count: 3 },
    { icon: Settings, label: "Settings" },
  ];
  return (
    <div className="grid overflow-hidden rounded-card border border-border-default bg-background-canvas shadow-raised sm:grid-cols-list-start">
      <aside className="hidden border-r border-border-default bg-background-surface p-150 sm:block">
        <p className="flex items-center gap-100 px-100 pb-200 pt-50 font-display text-body-sm font-bold text-text-primary">
          <span className="h-250 w-250 rounded-control bg-action-primary" /> Northwind
        </p>
        <ul className="space-y-25 text-body-sm">
          {nav.map(({ icon: Icon, label, active, count }) => (
            <li
              key={label}
              className={cn(
                "flex items-center gap-125 rounded-field px-100 py-75",
                active ? "bg-action-accent-subtle font-medium text-action-on-accent-subtle" : "text-text-secondary",
              )}
            >
              <Icon className="size-icon-sm" />
              {label}
              {count && <span className="ml-auto rounded-pill bg-action-primary px-75 text-caption text-action-on-primary">{count}</span>}
            </li>
          ))}
        </ul>
      </aside>
      <div className="min-w-0 p-200 sm:p-250">
        <div className="flex items-center justify-between gap-150">
          <div>
            <p className="text-caption text-text-tertiary">Workspace</p>
            <p className="font-display text-h4 font-semibold text-text-primary">Projects</p>
          </div>
          <div className="flex items-center gap-100">
            <span className="hidden h-450 w-450 place-items-center rounded-control border border-border-default bg-background-surface text-text-secondary sm:grid">
              <Bell className="size-icon-sm" />
            </span>
            <Button size="sm">
              <Plus className="size-icon-sm" /> New project
            </Button>
          </div>
        </div>
        <SearchField placeholder="Search projects…" className="mt-200 py-100 text-body-sm" />
        <ul className="mt-150 divide-y divide-border-default rounded-card border border-border-default bg-background-surface">
          {ROWS.map((r) => (
            <li key={r.name} className="flex items-center gap-150 px-150 py-125 text-body-sm">
              <span className="min-w-0 flex-1 truncate font-medium text-text-primary">{r.name}</span>
              <span className="hidden text-text-secondary md:block">{r.owner}</span>
              {r.status}
            </li>
          ))}
        </ul>
        <Alert variant="info" title="Theme updated" className="mt-150 text-body-sm">
          Every colour on this screen comes from a semantic token.
        </Alert>
      </div>
    </div>
  );
}

const SWATCHES = [
  ["action-primary", "--mt-color-action-primary"],
  ["background-canvas", "--mt-color-background-canvas"],
  ["background-surface", "--mt-color-background-surface"],
  ["text-primary", "--mt-color-text-primary"],
  ["feedback-success", "--mt-color-feedback-success"],
] as const;

/**
 * Live brand × theme × accent explorer for the MT Design tab. The preview carries its own
 * `data-brand`, `data-theme` and `data-accent`, and the semantic colour tokens re-resolve inside it.
 * `data-theme` is always set on the same element, because that rule is what re-reads the brand values.
 * Radius and fonts are resolved once at the page root, so the table below shows them per brand instead.
 */
export function MtThemeExplorer({ rows }: { rows: BrandRow[] }) {
  const [brand, setBrand] = useState<Brand>("a");
  const [theme, setTheme] = useState<Theme>("light");
  const [accent, setAccent] = useState("brand");

  return (
    <div className="space-y-300">
      <div className="flex flex-wrap items-end gap-x-300 gap-y-150">
        <div>
          <p className="mb-75 text-body-sm font-medium text-text-primary">Brand</p>
          <SegmentedControl
            aria-label="Brand"
            value={brand}
            onValueChange={setBrand}
            options={BRANDS.map((b) => ({ label: `Brand ${b.toUpperCase()}`, value: b }))}
          />
        </div>
        <div>
          <p className="mb-75 text-body-sm font-medium text-text-primary">Theme</p>
          <SegmentedControl
            aria-label="Theme"
            value={theme}
            onValueChange={setTheme}
            options={[
              { label: "Light", value: "light" },
              { label: "Dark", value: "dark" },
            ]}
          />
        </div>
        <div>
          <p id="mt-accent-label" className="mb-75 text-body-sm font-medium text-text-primary">
            Accent overlay
          </p>
          <Select value={accent} onValueChange={setAccent}>
            <SelectTrigger aria-labelledby="mt-accent-label" className="h-control-sm w-docs-select-md text-body-sm">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="brand">The brand&apos;s own</SelectItem>
              {ACCENTS.map((a) => (
                <SelectItem key={a} value={a}>
                  {titleCase(a)}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      <figure
        data-brand={brand}
        data-theme={theme}
        data-accent={accent === "brand" ? undefined : accent}
        className="ds-preview-stage rounded-container border border-border-default bg-background-canvas p-200 text-text-primary transition-colors duration-normal sm:p-300"
      >
        <div inert>
          <SampleApp />
        </div>
        <figcaption className="mt-200 flex flex-wrap items-center gap-x-200 gap-y-100">
          <span className="text-caption text-text-secondary">Resolved here:</span>
          {SWATCHES.map(([label, cssVar]) => (
            <span key={label} className="inline-flex items-center gap-75 font-mono text-caption text-text-secondary">
              <span aria-hidden="true" className="h-175 w-175 rounded-pill border border-border-default" style={{ backgroundColor: `var(${cssVar})` }} />
              {label}
            </span>
          ))}
        </figcaption>
      </figure>

      <div className="overflow-x-auto rounded-card border border-border-default bg-background-surface">
        <table className="w-full min-w-preview border-collapse text-left text-body-sm">
          <caption className="sr-only">What each brand changes</caption>
          <thead>
            <tr className="border-b border-border-default text-caption uppercase tracking-wide text-text-tertiary">
              <th scope="col" className="px-200 py-125 font-medium">
                Brand foundation
              </th>
              {BRANDS.map((b) => (
                <th
                  key={b}
                  scope="col"
                  className={cn("px-200 py-125 font-medium", b === brand && "bg-action-accent-subtle text-action-on-accent-subtle")}
                >
                  Brand {b.toUpperCase()}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.label} className="border-b border-border-default last:border-0">
                <th scope="row" className="px-200 py-150 font-medium text-text-primary">
                  {row.label}
                </th>
                {BRANDS.map((b) => (
                  <td key={b} className={cn("px-200 py-150 text-text-secondary", b === brand && "bg-background-surface-subtle")}>
                    <BrandValue kind={row.kind} value={row.values[b]} />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function BrandValue({ kind, value }: { kind: BrandRow["kind"]; value: string }) {
  if (kind === "color") {
    return (
      <span className="inline-flex items-center gap-100 font-mono text-caption">
        <span aria-hidden="true" className="h-200 w-200 rounded-pill border border-border-default" style={{ backgroundColor: value }} />
        {value}
      </span>
    );
  }
  if (kind === "radius") {
    return (
      <span className="inline-flex items-center gap-100 font-mono text-caption">
        <span aria-hidden="true" className="h-250 w-400 border-strong border-text-tertiary" style={{ borderRadius: value }} />
        {value}
      </span>
    );
  }
  return <span>{value.split(",")[0]}</span>;
}
