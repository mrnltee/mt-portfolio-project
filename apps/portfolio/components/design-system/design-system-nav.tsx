"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Command } from "cmdk";
import Link from "next/link";
import { ChevronDown, Copy, CornerDownLeft, FlaskConical, Hash, Search } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { useToast } from "@/components/ui/toast";
import { useMounted } from "@/lib/use-mounted";
import { cn } from "@/lib/utils";
import { COMPONENT_TOC, slugify } from "./component-toc";

/** A semantic token offered in search; selecting one copies its CSS variable. Built on the server (page.tsx). */
export interface SearchToken {
  name: string;
  cssVar: string;
  type: string;
}

export const FOUNDATIONS = [
  { id: "colors", label: "Color" },
  { id: "typography", label: "Typography" },
  { id: "spacing", label: "Spacing & grid" },
];

/** Every anchor on the page, in document order, with the label the nav shows for it. */
const SECTIONS: { id: string; label: string; category?: string }[] = [
  ...FOUNDATIONS,
  ...COMPONENT_TOC.flatMap((cat) => [
    { id: slugify(cat.title), label: cat.title, category: cat.title },
    ...cat.items.map((item) => ({ id: slugify(item), label: item, category: cat.title })),
  ]),
];

/** A section counts as "current" once its top passes this line (sticky header + mobile bar + a little air). */
const ACTIVE_LINE = 160;

/** Scroll-spy: the id of the last section whose top has passed ACTIVE_LINE. */
function useActiveSection() {
  const [active, setActive] = useState(SECTIONS[0].id);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      let current = SECTIONS[0].id;
      for (const s of SECTIONS) {
        const el = document.getElementById(s.id);
        if (el && el.getBoundingClientRect().top <= ACTIVE_LINE) current = s.id;
      }
      setActive(current);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    frame = requestAnimationFrame(update);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return active;
}

/**
 * Go to a section the same way a same-page link does, so SmoothScroll (Lenis) glides there, updates the
 * address bar and moves focus. Under reduced motion the browser does a normal jump.
 */
function jumpTo(id: string) {
  const link = document.createElement("a");
  link.href = `#${id}`;
  link.hidden = true;
  document.body.appendChild(link);
  link.click();
  link.remove();
}

function useShortcutLabel() {
  const mounted = useMounted();
  const isMac = mounted && /Mac|iPhone|iPad/.test(navigator.platform);
  return isMac ? "⌘K" : "Ctrl K";
}

/* ------------------------------------------------------------------ */

/** cmdk item value for a section: its label, so the label is what gets matched. */
const itemValue = (id: string) => SECTIONS.find((s) => s.id === id)?.label ?? id;

/** Every typed word must appear in the item (or its keywords). cmdk's default fuzzy match lets "error" find "Menu (dropdown)". */
function matchWords(value: string, search: string, keywords?: string[]) {
  const haystack = `${value} ${keywords?.join(" ") ?? ""}`.toLowerCase();
  const words = search.toLowerCase().split(/\s+/).filter(Boolean);
  return words.every((w) => haystack.includes(w)) ? 1 : 0;
}

const groupHeading =
  "[&_[cmdk-group-heading]]:px-150 [&_[cmdk-group-heading]]:pb-75 [&_[cmdk-group-heading]]:pt-150 [&_[cmdk-group-heading]]:text-caption [&_[cmdk-group-heading]]:font-semibold [&_[cmdk-group-heading]]:uppercase [&_[cmdk-group-heading]]:tracking-wide [&_[cmdk-group-heading]]:text-text-tertiary";
const itemClass =
  "flex min-h-touch-target cursor-pointer items-center gap-150 rounded-field px-150 py-100 text-body-sm text-text-primary data-[selected=true]:bg-background-surface-subtle";

function CommandPalette({
  open,
  onOpenChange,
  active,
  tokens,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  active: string;
  tokens: SearchToken[];
}) {
  const { toast } = useToast();
  const [query, setQuery] = useState("");
  const pending = useRef<string | null>(null);
  const [selected, setSelected] = useState("");
  const [wasOpen, setWasOpen] = useState(open);

  // On open, start the list on the section the visitor is reading (compared during render, not in an effect).
  if (open !== wasOpen) {
    setWasOpen(open);
    if (open) setSelected(itemValue(active));
  }

  const go = (id: string) => {
    pending.current = id;
    onOpenChange(false);
  };

  const copyToken = async (t: SearchToken) => {
    const value = `var(${t.cssVar})`;
    onOpenChange(false);
    try {
      await navigator.clipboard.writeText(value);
      toast({ title: "Token copied", description: value, variant: "success" });
    } catch {
      toast({ title: "Couldn't copy", description: value, variant: "error" });
    }
  };

  const current = (id: string) =>
    id === active ? <span className="ml-auto text-caption text-text-tertiary">You are here</span> : null;

  return (
    <Dialog
      open={open}
      onOpenChange={(next) => {
        if (!next) setQuery("");
        onOpenChange(next);
      }}
    >
      <DialogContent
        className="top-[12vh] max-w-dialog-xl translate-y-0 overflow-hidden p-0 sm:p-0"
        onCloseAutoFocus={(event) => {
          // Jump after the dialog has closed and unlocked scrolling; keep focus on the target, not the trigger.
          if (!pending.current) return;
          event.preventDefault();
          jumpTo(pending.current);
          pending.current = null;
        }}
      >
        <DialogTitle className="sr-only">Search the design system</DialogTitle>
        <DialogDescription className="sr-only">
          Jump to a foundation or component, or copy a design token. Use the arrow keys to move and Enter to select.
        </DialogDescription>
        <Command label="Search the design system" loop value={selected} onValueChange={setSelected} filter={matchWords}>
          <div className="flex items-center gap-150 border-b border-border-default pl-200 pr-700">
            <Search className="size-icon-md shrink-0 text-text-tertiary" aria-hidden="true" />
            <Command.Input
              value={query}
              onValueChange={setQuery}
              placeholder="Search components and tokens…"
              className="h-700 w-full bg-transparent text-body text-text-primary outline-none placeholder:text-text-tertiary"
            />
          </div>
          <Command.List className={cn("max-h-[min(60vh,theme(maxHeight.docs-command-list))] overflow-y-auto p-100", groupHeading)}>
            <Command.Empty className="px-150 py-500 text-center text-body-sm text-text-secondary">
              Nothing matches “{query}”.
            </Command.Empty>

            <Command.Group heading="Foundations">
              {FOUNDATIONS.map((f) => (
                <Command.Item key={f.id} value={itemValue(f.id)} onSelect={() => go(f.id)} className={itemClass}>
                  <Hash className="size-icon-sm shrink-0 text-text-tertiary" aria-hidden="true" />
                  {f.label}
                  {current(f.id)}
                </Command.Item>
              ))}
            </Command.Group>

            {COMPONENT_TOC.map((cat) => (
              <Command.Group key={cat.title} heading={cat.title}>
                {cat.items.map((item) => (
                  <Command.Item
                    key={item}
                    value={itemValue(slugify(item))}
                    keywords={[cat.title]}
                    onSelect={() => go(slugify(item))}
                    className={itemClass}
                  >
                    <Hash className="size-icon-sm shrink-0 text-text-tertiary" aria-hidden="true" />
                    {item}
                    {current(slugify(item))}
                  </Command.Item>
                ))}
              </Command.Group>
            ))}

            {/* ~150 tokens would bury the sections, so they only join the list once the visitor types. */}
            {query.trim().length > 0 && (
              <Command.Group heading="Tokens · select to copy">
                {tokens.map((t) => (
                  <Command.Item
                    key={t.name}
                    value={`token ${t.cssVar}`}
                    onSelect={() => copyToken(t)}
                    className={itemClass}
                  >
                    {t.type === "color" ? (
                      <span
                        className="h-200 w-200 shrink-0 rounded-control border border-border-default"
                        style={{ backgroundColor: `var(${t.cssVar})` }}
                        aria-hidden="true"
                      />
                    ) : (
                      <Copy className="size-icon-sm shrink-0 text-text-tertiary" aria-hidden="true" />
                    )}
                    <span className="min-w-0 truncate font-mono text-caption">{t.cssVar}</span>
                    <span className="ml-auto shrink-0 text-caption text-text-tertiary">{t.type}</span>
                  </Command.Item>
                ))}
              </Command.Group>
            )}
          </Command.List>
          <div className="hidden items-center gap-200 border-t border-border-default px-200 py-125 text-caption text-text-tertiary sm:flex">
            <span>↑ ↓ to move</span>
            <span className="inline-flex items-center gap-50">
              <CornerDownLeft className="h-175 w-175" aria-hidden="true" /> to select
            </span>
            <span>Esc to close</span>
          </div>
        </Command>
      </DialogContent>
    </Dialog>
  );
}

/* ------------------------------------------------------------------ */

function SearchTrigger({ onOpen }: { onOpen: () => void }) {
  const shortcut = useShortcutLabel();
  return (
    <button
      type="button"
      onClick={onOpen}
      aria-haspopup="dialog"
      className="focus-ring flex h-control-md w-full items-center gap-100 rounded-field border border-border-default bg-background-surface px-150 text-body-sm text-text-tertiary transition-colors duration-fast hover:border-border-strong hover:text-text-secondary"
    >
      <Search className="size-icon-sm shrink-0" aria-hidden="true" />
      <span className="flex-1 text-left">Search</span>
      <kbd className="rounded-control border border-border-default bg-background-surface-subtle px-75 font-sans text-caption text-text-secondary">
        {shortcut}
      </kbd>
    </button>
  );
}

const headClass = "text-caption font-semibold uppercase tracking-wide text-text-tertiary";

function Sidebar({ active, onOpenSearch }: { active: string; onOpenSearch: () => void }) {
  const navRef = useRef<HTMLElement>(null);
  const activeCategory = SECTIONS.find((s) => s.id === active)?.category;

  // Keep the current link in view inside the sidebar's own scroll area (never scrolls the page).
  useEffect(() => {
    const nav = navRef.current;
    const link = nav?.querySelector<HTMLElement>(`[data-section="${active}"]`);
    if (!nav || !link) return;
    const navBox = nav.getBoundingClientRect();
    const linkBox = link.getBoundingClientRect();
    // The search box and sandbox link stick to the top of the sidebar, so leave room for them above the link.
    if (linkBox.top < navBox.top + 140) nav.scrollTop -= navBox.top + 140 - linkBox.top;
    else if (linkBox.bottom > navBox.bottom - 48) nav.scrollTop += linkBox.bottom - (navBox.bottom - 48);
  }, [active]);

  const childLink = (id: string, label: string) => {
    const isActive = id === active;
    return (
      <a
        href={`#${id}`}
        data-section={id}
        aria-current={isActive ? "location" : undefined}
        className={cn(
          "focus-ring -ml-px block border-l-strong py-50 pl-150 text-body-sm transition-colors duration-fast",
          isActive
            ? "border-action-primary font-medium text-text-primary"
            : "border-transparent text-text-secondary hover:border-border-strong hover:text-text-primary",
        )}
      >
        {label}
      </a>
    );
  };

  return (
    <nav
      ref={navRef}
      aria-label="On this page"
      className="hidden lg:sticky lg:top-1000 lg:block lg:max-h-[calc(100vh-theme(spacing.1200))] lg:self-start lg:overflow-auto lg:pb-500 lg:pr-100"
    >
      <div className="sticky top-0 z-10 bg-background-canvas pb-250">
        <SearchTrigger onOpen={onOpenSearch} />
        <Link
          href="/design-system/sandbox"
          className="focus-ring mt-100 flex h-control-md items-center gap-100 rounded-field px-150 text-body-sm font-medium text-text-secondary transition-colors duration-fast hover:bg-background-surface-subtle hover:text-action-primary"
        >
          <FlaskConical className="size-icon-sm shrink-0" aria-hidden="true" /> Open the sandbox
        </Link>
      </div>

      <p className={headClass}>Foundations</p>
      <ul className="mt-100 border-l border-border-default">
        {FOUNDATIONS.map((f) => (
          <li key={f.id}>{childLink(f.id, f.label)}</li>
        ))}
      </ul>

      <p className={cn("mt-300", headClass)}>Components</p>
      <ul className="mt-100 space-y-200">
        {COMPONENT_TOC.map((cat) => {
          const id = slugify(cat.title);
          const inCategory = activeCategory === cat.title;
          return (
            <li key={cat.title}>
              <a
                href={`#${id}`}
                data-section={id}
                aria-current={active === id ? "location" : undefined}
                className={cn(
                  "focus-ring block rounded-control text-body-sm font-semibold transition-colors duration-fast",
                  inCategory ? "text-action-primary" : "text-text-primary hover:text-action-primary",
                )}
              >
                {cat.title}
              </a>
              <ul className="mt-75 border-l border-border-default">
                {cat.items.map((item) => (
                  <li key={item}>{childLink(slugify(item), item)}</li>
                ))}
              </ul>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

/** Small screens: a bar that sticks under the site header, names the current section and opens the jump menu. */
function MobileBar({ active, onOpen }: { active: string; onOpen: () => void }) {
  const section = SECTIONS.find((s) => s.id === active);
  const where = section?.category && section.category !== section.label ? `${section.category} · ${section.label}` : section?.label;
  return (
    <div className="sticky top-800 z-30 -mx-250 mb-400 border-b border-border-default bg-background-canvas/90 px-250 py-100 backdrop-blur-chrome sm:-mx-400 sm:px-400 lg:hidden">
      <button
        type="button"
        onClick={onOpen}
        aria-haspopup="dialog"
        className="focus-ring flex min-h-touch-target w-full items-center gap-150 rounded-field border border-border-default bg-background-surface px-150 text-left"
      >
        <Search className="size-icon-sm shrink-0 text-text-tertiary" aria-hidden="true" />
        <span className="min-w-0 flex-1">
          <span className="block text-caption text-text-tertiary">On this page</span>
          <span className="block truncate text-body-sm font-medium text-text-primary">{where}</span>
        </span>
        <ChevronDown className="size-icon-sm shrink-0 text-text-tertiary" aria-hidden="true" />
      </button>
    </div>
  );
}

/**
 * Navigation for the Portfolio UI tab of /design-system: a scroll-spy sidebar (desktop), a sticky
 * "On this page" bar (mobile) and a ⌘K / Ctrl K search that jumps to any section or copies a token.
 */
export function DesignSystemNav({ tokens }: { tokens: SearchToken[] }) {
  const active = useActiveSection();
  const [open, setOpen] = useState(false);
  const openSearch = useCallback(() => setOpen(true), []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((o) => !o);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const sortedTokens = useMemo(() => [...tokens].sort((a, b) => a.name.localeCompare(b.name)), [tokens]);

  return (
    <>
      <MobileBar active={active} onOpen={openSearch} />
      <Sidebar active={active} onOpenSearch={openSearch} />
      <CommandPalette open={open} onOpenChange={setOpen} active={active} tokens={sortedTokens} />
    </>
  );
}
