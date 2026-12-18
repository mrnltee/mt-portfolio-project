"use client";

import { Component, useEffect, useMemo, useState } from "react";
import type { ComponentType, ReactNode } from "react";
import { useSearchParams } from "next/navigation";
import { useTheme } from "next-themes";
import { overlays } from "@mt/tokens";
import { motion as mtMotion } from "@mt/tokens/motion";
import { Download, FileCode2, RotateCcw } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Combobox } from "@/components/ui/combobox";
import { SegmentedControl } from "@/components/ui/segmented-control";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Spinner } from "@/components/ui/spinner";
import { cn } from "@/lib/utils";
import { useMounted } from "@/lib/use-mounted";
import { COMPONENT_TOC, slugify } from "../component-toc";
import { DEMO_SNIPPETS, exampleFileName, uiModulesOf } from "../demo-snippets";
import { CopyCodeButton } from "../code-block";
import { downloadText } from "../downloads";
import { SourceLinks } from "../source-links";
import { CodeEditor } from "./code-editor";
import { compileExample } from "./compile";

/** Every example that has runnable code, in page order. */
const EXAMPLES = COMPONENT_TOC.flatMap((cat) => cat.items.filter((item) => DEMO_SNIPPETS[item]));
const OPTIONS = EXAMPLES.map((title) => ({ label: title, value: slugify(title) }));
const titleFor = (slug: string | null) => EXAMPLES.find((t) => slugify(t) === slug) ?? EXAMPLES[0];

type ThemeChoice = "site" | "light" | "dark";
type WidthChoice = "full" | "tablet" | "phone";
const WIDTH: Record<WidthChoice, string> = { full: "max-w-none", tablet: "max-w-docs-viewport-tablet", phone: "max-w-docs-viewport-phone" };
const ACCENTS = overlays.accent.values;

const errorText = (err: unknown) => (err instanceof Error ? err.message : String(err));

/** Catches errors thrown while the example renders, so a typo shows a message instead of breaking the page. */
class PreviewBoundary extends Component<{ children: ReactNode }, { error: Error | null }> {
  state = { error: null as Error | null };
  static getDerivedStateFromError(error: Error) {
    return { error };
  }
  render() {
    if (!this.state.error) return this.props.children;
    return (
      <div role="alert" data-sandbox-error="" className="max-w-docs-error rounded-card border border-feedback-error bg-feedback-error-surface p-200 text-body-sm text-text-primary">
        <p className="font-semibold text-feedback-error">The example threw an error while rendering</p>
        <p className="mt-50 whitespace-pre-wrap font-mono text-caption">{this.state.error.message}</p>
      </div>
    );
  }
}

/**
 * The /design-system sandbox: edit a component example on the left and see it render live on the
 * right, with this site's real components, tokens and theme. Like JSFiddle, but for this system.
 * Edits are kept per example while you switch between them; Reset restores the original.
 */
export function Sandbox() {
  const params = useSearchParams();
  const [title, setTitle] = useState(() => titleFor(params.get("example")));
  const [drafts, setDrafts] = useState<Record<string, string>>({});
  const code = drafts[title] ?? DEMO_SNIPPETS[title];
  const edited = code !== DEMO_SNIPPETS[title];

  const [result, setResult] = useState<{ Component: ComponentType; code: string; version: number } | null>(null);
  const [failure, setFailure] = useState<{ message: string; code: string } | null>(null);
  const [theme, setTheme] = useState<ThemeChoice>("site");
  const { resolvedTheme } = useTheme();
  const mounted = useMounted();
  // Always set data-theme on the pane: the theme rule is what re-reads the brand/accent values there, so an
  // accent on its own (theme "Site") would otherwise change nothing. "Site" resolves to the site's theme.
  const paneTheme = theme === "site" ? (mounted ? resolvedTheme : undefined) : theme;
  const [accent, setAccent] = useState<string>("site");
  const [width, setWidth] = useState<WidthChoice>("full");

  // Recompile shortly after typing stops. The last version that worked stays on screen meanwhile.
  useEffect(() => {
    let cancelled = false;
    const timer = setTimeout(() => {
      compileExample(code).then(
        (Example) => {
          if (cancelled) return;
          setResult((prev) => ({ Component: Example, code, version: (prev?.version ?? 0) + 1 }));
          setFailure(null);
        },
        (err) => {
          if (!cancelled) setFailure({ message: errorText(err), code });
        },
      );
    }, mtMotion.delay.debounce);
    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [code]);

  const status = failure?.code === code ? "error" : result?.code === code ? "live" : "updating";
  const modules = useMemo(() => uiModulesOf(code), [code]);
  const fileName = exampleFileName(title);

  const choose = (slug: string) => {
    const next = titleFor(slug);
    setTitle(next);
    const url = new URL(window.location.href);
    url.searchParams.set("example", slug);
    history.replaceState(history.state, "", url);
  };

  const setCode = (value: string) => setDrafts((d) => ({ ...d, [title]: value }));
  const reset = () =>
    setDrafts((d) => {
      const rest = { ...d };
      delete rest[title];
      return rest;
    });

  const { Component: Example, version } = result ?? {};

  return (
    <div className="space-y-200">
      {/* ---------- Toolbar ---------- */}
      <div className="flex flex-col gap-150 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-150">
          <span id="sandbox-example-label" className="text-body-sm font-medium text-text-secondary">
            Example
          </span>
          <Combobox
            aria-labelledby="sandbox-example-label"
            options={OPTIONS}
            value={slugify(title)}
            onValueChange={choose}
            searchPlaceholder="Find a component…"
            className="w-docs-field"
          />
        </div>
        <div className="flex flex-wrap items-center gap-100">
          <Button variant="ghost" size="sm" onClick={reset} disabled={!edited} className="gap-75">
            <RotateCcw className="size-icon-sm" aria-hidden="true" /> Reset
          </Button>
          <CopyCodeButton text={code} label={fileName} />
          <Button variant="secondary" size="sm" onClick={() => downloadText(fileName, code)} className="gap-75">
            <Download className="size-icon-sm" aria-hidden="true" /> Download
          </Button>
        </div>
      </div>

      {/* ---------- Editor | Preview ---------- */}
      <div className="grid grid-cols-1 gap-200 lg:h-[calc(100dvh-var(--mt-layout-offset-sandbox-chrome))] lg:min-h-panel-4xl lg:grid-cols-2">
        <section aria-label="Code" className="flex h-docs-editor min-h-0 flex-col overflow-hidden rounded-card border border-border-default bg-background-surface shadow-surface lg:h-auto">
          <div className="flex items-center justify-between gap-150 border-b border-border-default px-200 py-125">
            <p className="flex min-w-0 items-center gap-100 font-mono text-caption text-text-secondary">
              <FileCode2 className="size-icon-sm shrink-0" aria-hidden="true" />
              <span className="truncate">{fileName}</span>
              {edited && <span className="text-text-tertiary">· edited</span>}
            </p>
            <span role="status" aria-live="polite">
              {status === "live" && <Badge variant="success">Live</Badge>}
              {status === "updating" && <Badge>Updating…</Badge>}
              {status === "error" && <Badge variant="error">Error</Badge>}
            </span>
          </div>
          <CodeEditor value={code} onChange={setCode} label={`${title} example code`} describedBy="sandbox-editor-help" />
          <p id="sandbox-editor-help" className="border-t border-border-default px-200 py-100 text-caption text-text-tertiary">
            Updates as you type · Tab indents · Esc, then Tab, leaves the editor
          </p>
        </section>

        <section aria-label="Preview" className="flex h-docs-editor min-h-0 flex-col overflow-hidden rounded-card border border-border-default bg-background-surface shadow-surface lg:h-auto">
          <div className="flex flex-wrap items-center gap-x-200 gap-y-100 border-b border-border-default px-200 py-100">
            <SegmentedControl
              aria-label="Preview theme"
              value={theme}
              onValueChange={setTheme}
              options={[
                { label: "Site", value: "site" },
                { label: "Light", value: "light" },
                { label: "Dark", value: "dark" },
              ]}
            />
            <Select value={accent} onValueChange={setAccent}>
              <SelectTrigger aria-label="Preview accent" className="h-control-sm w-docs-select-sm text-body-sm">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="site">Site accent</SelectItem>
                {ACCENTS.map((a) => (
                  <SelectItem key={a} value={a}>
                    {a.replace("-", " ").replace(/^./, (c) => c.toUpperCase())}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {/* On a phone the pane is already narrower than "Tablet", so the width switch only shows on larger screens. */}
            <div className="hidden md:block">
            <SegmentedControl
              aria-label="Preview width"
              value={width}
              onValueChange={setWidth}
              options={[
                { label: "Full", value: "full" },
                { label: "Tablet", value: "tablet" },
                { label: "Phone", value: "phone" },
              ]}
            />
            </div>
          </div>

          <div
            data-theme={paneTheme}
            data-accent={accent === "site" ? undefined : accent}
            className="ds-preview-stage min-h-0 flex-1 overflow-auto bg-background-canvas text-text-primary"
          >
            <div
              className={cn(
                "mx-auto flex min-h-full items-start justify-center p-300 transition-opacity duration-fast sm:p-400",
                width !== "full" && "border-x border-dashed border-border-default bg-background-canvas",
                WIDTH[width],
                status === "error" && "opacity-50",
              )}
            >
              {Example ? (
                <PreviewBoundary key={version}>
                  <Example />
                </PreviewBoundary>
              ) : status === "error" ? null : (
                <div className="flex items-center gap-150 text-body-sm text-text-secondary">
                  <Spinner /> Loading the compiler…
                </div>
              )}
            </div>
          </div>

          {status === "error" && failure && (
            <div role="alert" data-sandbox-error="" className="max-h-docs-error overflow-auto border-t border-feedback-error bg-feedback-error-surface px-200 py-150">
              <p className="text-body-sm font-semibold text-feedback-error">
                {Example ? "Can't run this yet. Showing the last version that worked." : "Can't run this code."}
              </p>
              <p className="mt-50 whitespace-pre-wrap font-mono text-caption text-text-primary">{failure.message}</p>
            </div>
          )}
        </section>
      </div>

      {/* ---------- Source downloads ---------- */}
      <div className="flex flex-col gap-100 rounded-card border border-border-default bg-background-surface px-200 py-150 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-body-sm text-text-secondary">
          <span className="font-medium text-text-primary">Component source.</span> Built on the{" "}
          <code className="rounded-inline bg-background-surface-subtle px-50 text-caption">@mt/tokens</code> Tailwind preset and{" "}
          <code className="rounded-inline bg-background-surface-subtle px-50 text-caption">cn()</code>.
        </p>
        <SourceLinks modules={modules} />
      </div>
    </div>
  );
}
