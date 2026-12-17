"use client";

import { useState } from "react";
import type { CSSProperties, ReactNode } from "react";
import {
  Bell,
  Settings,
  Plus,
  MoreHorizontal,
  Pencil,
  Copy,
  Trash2,
  Bold,
  Italic,
  Underline,
  AlignLeft,
  AlignCenter,
  Inbox,
  Home,
  Search,
  Star,
  Heart,
  Download,
  Check,
  ChevronRight,
  Layers,
  Palette,
  Mail,
  Eye,
  Code2,
  FlaskConical,
  Moon,
  SlidersHorizontal,
  Sun,
} from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import { IconButton } from "@/components/ui/icon-button";
import { ButtonGroup } from "@/components/ui/button-group";
import { SegmentedControl } from "@/components/ui/segmented-control";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";
import { Toolbar, ToolbarButton, ToolbarSeparator } from "@/components/ui/toolbar";
import { Input, Label, Textarea } from "@/components/ui/input";
import { FormField } from "@/components/ui/form-field";
import { SearchField } from "@/components/ui/search-field";
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "@/components/ui/select";
import { Combobox } from "@/components/ui/combobox";
import { Checkbox } from "@/components/ui/checkbox";
import { Radio } from "@/components/ui/radio";
import { Switch } from "@/components/ui/switch";
import { Slider } from "@/components/ui/slider";
import { DatePicker } from "@/components/ui/date-picker";
import { FileUpload } from "@/components/ui/file-upload";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { Pagination } from "@/components/ui/pagination";
import { Stepper } from "@/components/ui/stepper";
import { SideNav } from "@/components/ui/side-nav";
import { LinkList } from "@/components/ui/link-list";
import { Alert } from "@/components/ui/alert";
import { Banner } from "@/components/ui/banner";
import { useToast } from "@/components/ui/toast";
import { Progress } from "@/components/ui/progress";
import { Spinner } from "@/components/ui/spinner";
import { Skeleton } from "@/components/ui/skeleton";
import { EmptyState } from "@/components/ui/empty-state";
import { Badge } from "@/components/ui/badge";
import { Tooltip, TooltipProvider } from "@/components/ui/tooltip";
import { Dialog, DialogTrigger, DialogContent, DialogTitle, DialogDescription, DialogClose } from "@/components/ui/dialog";
import { Card, CardBody } from "@/components/ui/card";
import { Tag, FilterTag } from "@/components/ui/tag";
import { MaterialIcon } from "@/components/ui/material-icon";
import { cn } from "@/lib/utils";
import { COMPONENT_TOC, slugify } from "./component-toc";
import Link from "next/link";
import { DEMO_SNIPPETS, exampleFileName, uiModulesOf } from "./demo-snippets";
import { downloadText } from "./downloads";
import { SourceLinks } from "./source-links";
import { PLAYGROUNDS, PlaygroundPanel } from "./playgrounds";
import { useTheme } from "next-themes";
import { useMounted } from "@/lib/use-mounted";
import { CodeBlock } from "./code-block";

const focusPreviewStyle: CSSProperties = { outline: "2px solid var(--mt-color-focus-ring)", outlineOffset: "2px" };

function Category({ title, children }: { title: string; children: ReactNode }) {
  const count = COMPONENT_TOC.find((c) => c.title === title)?.items.length;
  return (
    <section id={slugify(title)} aria-labelledby={`${slugify(title)}-heading`} className="scroll-mt-1600 pt-300 first:pt-0">
      <div className="flex items-baseline gap-150">
        <h3 id={`${slugify(title)}-heading`} className="font-display text-h3 font-bold text-text-primary">
          {title}
        </h3>
        {count !== undefined && <span className="text-body-sm text-text-tertiary">{count} components</span>}
      </div>
      <div className="mt-300 space-y-400">{children}</div>
    </section>
  );
}

/** Flip one preview to the other theme without changing the site's. Starts on the site theme. */
function useStageTheme() {
  const { resolvedTheme } = useTheme();
  const mounted = useMounted();
  const [flipped, setFlipped] = useState(false);
  const opposite: "light" | "dark" = mounted && resolvedTheme === "dark" ? "light" : "dark";
  return { stageTheme: flipped ? opposite : undefined, flipped, opposite, toggle: () => setFlipped((f) => !f) };
}

/**
 * One component: a framed card with a live Preview, an optional props Playground, a copyable Code tab
 * (snippets in demo-snippets.ts), a light/dark flip for the preview and a link to the sandbox.
 */
function Demo({ title, note, children }: { title: string; note?: string; children: ReactNode }) {
  const id = slugify(title);
  const code = DEMO_SNIPPETS[title];
  const hasPlayground = Boolean(PLAYGROUNDS[title]);
  const { stageTheme, flipped, opposite, toggle } = useStageTheme();
  const preview = (
    <div
      data-theme={stageTheme}
      className="ds-preview-stage flex min-h-docs-stage flex-wrap items-start gap-x-500 gap-y-300 bg-background-surface p-300 text-body text-text-primary sm:p-400"
    >
      {children}
    </div>
  );
  const trigger = "gap-75 px-0 pb-150 pt-50";

  return (
    <article id={id} aria-labelledby={`${id}-title`} className="scroll-mt-1600 overflow-hidden rounded-card border border-border-default bg-background-surface shadow-surface">
      <Tabs defaultValue="preview">
        <div className="flex flex-col gap-150 border-b border-border-default px-250 pt-200 lg:flex-row lg:items-end lg:justify-between">
          <div className="min-w-0 pb-50 lg:pb-150">
            <h4 id={`${id}-title`} className="font-display text-h4 font-semibold text-text-primary">
              {title}
            </h4>
            {note && <p className="mt-25 text-body-sm text-text-secondary">{note}</p>}
          </div>
          <div className="flex shrink-0 flex-wrap items-center gap-x-200">
            {code && (
              <TabsList aria-label={`${title} view`} className="gap-200 border-0">
                <TabsTrigger value="preview" className={trigger}>
                  <Eye className="size-icon-sm" aria-hidden="true" /> Preview
                </TabsTrigger>
                {hasPlayground && (
                  <TabsTrigger value="playground" className={trigger}>
                    <SlidersHorizontal className="size-icon-sm" aria-hidden="true" /> Playground
                  </TabsTrigger>
                )}
                <TabsTrigger value="code" className={trigger}>
                  <Code2 className="size-icon-sm" aria-hidden="true" /> Code
                </TabsTrigger>
              </TabsList>
            )}
            <span aria-hidden="true" className="mb-150 hidden h-200 w-px bg-border-default sm:block" />
            <div className="mb-150 flex items-center gap-150">
              <IconButton
                size="sm"
                variant="ghost"
                aria-pressed={flipped}
                aria-label={`Show ${title} preview in ${opposite} mode`}
                onClick={toggle}
                className={cn(flipped && "bg-action-accent-subtle text-action-on-accent-subtle")}
              >
                {opposite === "dark" ? <Moon className="size-icon-sm" aria-hidden="true" /> : <Sun className="size-icon-sm" aria-hidden="true" />}
              </IconButton>
              {code && (
                <Link
                  href={`/design-system/sandbox?example=${id}`}
                  className="focus-ring inline-flex items-center gap-75 rounded-control text-body-sm font-medium text-text-secondary transition-colors duration-fast hover:text-action-primary"
                >
                  <FlaskConical className="size-icon-sm" aria-hidden="true" /> Sandbox
                </Link>
              )}
            </div>
          </div>
        </div>
        {code ? (
          <>
            <TabsContent value="preview" className="mt-0">
              {preview}
            </TabsContent>
            {hasPlayground && (
              <TabsContent value="playground" className="mt-0 text-body text-text-primary">
                <PlaygroundPanel title={title} stageTheme={stageTheme} />
              </TabsContent>
            )}
            <TabsContent value="code" className="mt-0 bg-background-surface-subtle">
              <CodeBlock code={code} label={title} />
              <div className="flex flex-col gap-150 border-t border-border-default px-250 py-150 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex flex-wrap items-center gap-100">
                  <span className="text-caption text-text-tertiary">Source</span>
                  <SourceLinks modules={uiModulesOf(code)} />
                </div>
                <Button
                  variant="secondary"
                  size="sm"
                  className="shrink-0 gap-75 self-start sm:self-auto"
                  onClick={() => downloadText(exampleFileName(title), code)}
                >
                  <Download className="size-icon-sm" aria-hidden="true" /> {exampleFileName(title)}
                </Button>
              </div>
            </TabsContent>
          </>
        ) : (
          preview
        )}
      </Tabs>
    </article>
  );
}

function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="flex flex-col items-start gap-100">
      {children}
      <span className="text-caption text-text-secondary">{label}</span>
    </div>
  );
}

function ToastDemo() {
  const { toast } = useToast();
  return (
    <div className="flex flex-wrap gap-150">
      <Button size="sm" variant="secondary" onClick={() => toast({ title: "Saved", description: "Your changes were saved.", variant: "success" })}>
        Show success
      </Button>
      <Button size="sm" variant="secondary" onClick={() => toast({ title: "Upload failed", description: "Please try again.", variant: "error" })}>
        Show error
      </Button>
    </div>
  );
}

const LUCIDE = [Home, Search, Settings, Bell, Heart, Star, Download, Trash2, Plus, Inbox, Check, ChevronRight];
const MATERIAL = ["home", "search", "settings", "notifications", "favorite", "star", "download", "delete", "add", "inbox", "done", "chevron_right"];
const TOOLS = [
  { label: "Figma", value: "figma" },
  { label: "Sketch", value: "sketch" },
  { label: "Framer", value: "framer" },
  { label: "Adobe XD", value: "xd" },
  { label: "Penpot", value: "penpot" },
];

export function ComponentLibrary() {
  const [seg, setSeg] = useState("day");
  const [page, setPage] = useState(2);
  const [combo, setCombo] = useState<string>();
  const [date, setDate] = useState<Date>();

  return (
    <TooltipProvider delayDuration={200}>
      <div className="space-y-800">
        {/* ---------------- BUTTONS & ACTIONS ---------------- */}
        <Category title="Buttons & actions">
          <Demo title="Button" note="Six variants, from the main call to action to a quiet text link.">
            <div className="flex flex-col gap-250">
              <div className="flex flex-wrap items-center gap-150">
                <Button variant="primary">Primary</Button>
                <Button variant="secondary">Secondary</Button>
                <Button variant="tertiary">Tertiary</Button>
                <Button variant="danger">Danger</Button>
                <Button variant="ghost">Ghost</Button>
                <Button variant="link">Link</Button>
              </div>
              <div className="flex flex-wrap items-center gap-150">
                <Button>Default</Button>
                <span className={cn(buttonVariants({ variant: "primary", size: "md" }))} style={{ backgroundColor: "var(--mt-color-action-primary-hover)" }}>
                  Hover
                </span>
                <span className={cn(buttonVariants({ variant: "primary", size: "md" }))} style={focusPreviewStyle}>
                  Focus
                </span>
                <Button disabled>Disabled</Button>
              </div>
            </div>
          </Demo>

          <Demo title="Icon button" note="An icon-only button. Always give it an aria-label so screen readers can name it.">
            <Field label="Ghost">
              <IconButton aria-label="Notifications" variant="ghost">
                <Bell className="size-icon-md" />
              </IconButton>
            </Field>
            <Field label="Secondary">
              <IconButton aria-label="Settings" variant="secondary">
                <Settings className="size-icon-md" />
              </IconButton>
            </Field>
            <Field label="Primary">
              <IconButton aria-label="Add" variant="primary">
                <Plus className="size-icon-md" />
              </IconButton>
            </Field>
          </Demo>

          <Demo title="Button group" note="Related actions joined into one control.">
            <ButtonGroup>
              <Button variant="ghost" size="sm">Day</Button>
              <Button variant="ghost" size="sm">Week</Button>
              <Button variant="ghost" size="sm">Month</Button>
            </ButtonGroup>
          </Demo>

          <Demo title="Segmented control" note="Pick one option from a short set. Works like a radio group.">
            <SegmentedControl
              aria-label="Range"
              value={seg}
              onValueChange={setSeg}
              options={[
                { label: "Day", value: "day" },
                { label: "Week", value: "week" },
                { label: "Month", value: "month" },
              ]}
            />
          </Demo>

          <Demo title="Menu (dropdown)" note="A list of actions behind one button. Arrow keys move through it.">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="secondary" size="sm">Actions</Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start">
                <DropdownMenuLabel>Manage</DropdownMenuLabel>
                <DropdownMenuItem>
                  <Pencil className="size-icon-sm" /> Edit
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <Copy className="size-icon-sm" /> Duplicate
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem className="text-feedback-error">
                  <Trash2 className="size-icon-sm" /> Delete
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </Demo>

          <Demo title="Toolbar" note="A row of tools. Tab enters it once; arrow keys move between tools.">
            <Toolbar aria-label="Formatting">
              <ToolbarButton aria-label="Bold"><Bold className="size-icon-sm" /></ToolbarButton>
              <ToolbarButton aria-label="Italic"><Italic className="size-icon-sm" /></ToolbarButton>
              <ToolbarButton aria-label="Underline"><Underline className="size-icon-sm" /></ToolbarButton>
              <ToolbarSeparator />
              <ToolbarButton aria-label="Align left"><AlignLeft className="size-icon-sm" /></ToolbarButton>
              <ToolbarButton aria-label="Align center"><AlignCenter className="size-icon-sm" /></ToolbarButton>
            </Toolbar>
          </Demo>
        </Category>

        {/* ---------------- FORM CONTROLS ---------------- */}
        <Category title="Input & form controls">
          <Demo title="Text input" note="Default, focus, error and disabled states. The error look comes from aria-invalid.">
            <div className="grid w-full grid-cols-1 gap-300 sm:grid-cols-2 lg:grid-cols-4">
              <div>
                <Label htmlFor="ds-input-default">Default</Label>
                <Input id="ds-input-default" placeholder="you@example.com" />
              </div>
              <div>
                <Label htmlFor="ds-input-focus">Focus</Label>
                <Input id="ds-input-focus" placeholder="you@example.com" style={focusPreviewStyle} />
              </div>
              <div>
                <Label htmlFor="ds-input-error">Error</Label>
                <Input id="ds-input-error" defaultValue="not-an-email" aria-invalid="true" />
              </div>
              <div>
                <Label htmlFor="ds-input-disabled">Disabled</Label>
                <Input id="ds-input-disabled" placeholder="Disabled" disabled />
              </div>
            </div>
          </Demo>

          <Demo title="Textarea" note="For longer answers that run over several lines.">
            <Textarea placeholder="Write a message…" className="w-full max-w-docs-panel-md" />
          </Demo>

          <Demo title="Form field" note="Ties a label, hint and error message to any control.">
            <FormField label="Work email" hint="Used only for role inquiries." required className="w-docs-field">
              {(p) => <Input placeholder="you@company.com" {...p} />}
            </FormField>
            <FormField label="Work email" error="Enter a valid email address." className="w-docs-field">
              {(p) => <Input defaultValue="not-an-email" {...p} />}
            </FormField>
          </Demo>

          <Demo title="Search field" note="A text field with a search icon.">
            <SearchField placeholder="Search…" className="w-docs-field" />
          </Demo>

          <Demo title="Select" note="Pick one option from a list, by mouse, keyboard or screen reader.">
            <FormField label="Design tool" className="w-docs-field-narrow">
              {(p) => (
                <Select defaultValue="figma">
                  <SelectTrigger {...p}>
                    <SelectValue placeholder="Choose a tool" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="figma">Figma</SelectItem>
                    <SelectItem value="sketch">Sketch</SelectItem>
                    <SelectItem value="framer">Framer</SelectItem>
                  </SelectContent>
                </Select>
              )}
            </FormField>
          </Demo>

          <Demo title="Combobox / Autocomplete" note="Type to filter a long list, then pick one.">
            <FormField label="Tool" className="w-docs-field">
              {(p) => <Combobox {...p} options={TOOLS} value={combo} onValueChange={setCombo} placeholder="Select a tool" />}
            </FormField>
          </Demo>

          <Demo title="Checkbox · Radio · Switch" note="Checkbox for many choices, radio for one, switch for on/off settings.">
            <Field label="Checkbox">
              <div className="flex items-center gap-150">
                <Checkbox aria-label="Unchecked" />
                <Checkbox aria-label="Checked" defaultChecked />
                <Checkbox aria-label="Disabled" disabled />
              </div>
            </Field>
            <Field label="Radio">
              <div className="flex items-center gap-150">
                <Radio name="ds-radio" aria-label="One" defaultChecked />
                <Radio name="ds-radio" aria-label="Two" />
                <Radio name="ds-radio" aria-label="Disabled" disabled />
              </div>
            </Field>
            <Field label="Switch (off / on)">
              <div className="flex items-center gap-150">
                <Switch aria-label="Off" />
                <Switch aria-label="On" defaultChecked />
              </div>
            </Field>
          </Demo>

          <Demo title="Slider" note="Choose a value on a range by dragging or with the arrow keys.">
            <Slider defaultValue={[40]} max={100} step={1} className="w-docs-field" />
          </Demo>

          <Demo title="Date picker" note="A calendar in a popover for picking one date.">
            <DatePicker value={date} onChange={setDate} />
          </Demo>

          <Demo title="File upload" note="Click to browse, or drop files onto it.">
            <FileUpload className="w-full max-w-docs-panel-md" multiple />
          </Demo>
        </Category>

        {/* ---------------- NAVIGATION ---------------- */}
        <Category title="Navigation">
          <Demo title="Nav link" note="Shows which page you're on, to sighted and screen-reader users alike.">
            <div className="flex flex-wrap items-center gap-300">
              <span className="text-body-sm font-medium text-text-secondary">Default</span>
              <span className="text-body-sm font-medium text-text-primary">Hover</span>
              <span className="text-body-sm font-medium text-action-primary" aria-current="page">Active</span>
            </div>
          </Demo>

          <Demo title="Tabs" note="Switch between related panels without leaving the page.">
            <Tabs defaultValue="overview" className="w-full max-w-docs-panel-md">
              <TabsList>
                <TabsTrigger value="overview">Overview</TabsTrigger>
                <TabsTrigger value="specs">Specs</TabsTrigger>
                <TabsTrigger value="reviews">Reviews</TabsTrigger>
              </TabsList>
              <TabsContent value="overview">Overview panel content.</TabsContent>
              <TabsContent value="specs">Specs panel content.</TabsContent>
              <TabsContent value="reviews">Reviews panel content.</TabsContent>
            </Tabs>
          </Demo>

          <Demo title="Breadcrumb" note="Shows where a page sits, with links back up.">
            <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Case studies", href: "/case-studies" }, { label: "Extractly — Document AI" }]} />
          </Demo>

          <Demo title="Pagination" note="Move through a long list one page at a time.">
            <Pagination page={page} pageCount={5} onPageChange={setPage} />
          </Demo>

          <Demo title="Stepper" note="Shows progress through a task with several steps.">
            <Stepper steps={[{ label: "Account" }, { label: "Profile" }, { label: "Review" }]} current={1} />
          </Demo>

          <Demo title="Side nav" note="Vertical navigation that highlights the current page.">
            <SideNav
              items={[
                { label: "Home", href: "/", icon: Home },
                { label: "Case studies", href: "/case-studies", icon: Layers },
                { label: "Design system", href: "/design-system", icon: Palette },
                { label: "Contact", href: "/contact", icon: Mail },
              ]}
            />
          </Demo>

          <Demo title="Link list" note="A list of links, each with a short description.">
            <LinkList
              className="w-full max-w-docs-panel-md"
              items={[
                { label: "Case studies", href: "/case-studies", description: "Full project write-ups" },
                { label: "Design system", href: "/design-system", description: "Tokens & components" },
                { label: "Contact", href: "/contact", description: "Get in touch" },
              ]}
            />
          </Demo>
        </Category>

        {/* ---------------- FEEDBACK & STATUS ---------------- */}
        <Category title="Feedback & status">
          <Demo title="Inline alert" note="A message inside the page, with its own colour and icon for each status.">
            <div className="flex w-full max-w-docs-panel-lg flex-col gap-150">
              <Alert variant="info" title="Heads up">This is an informational message.</Alert>
              <Alert variant="success" title="Saved">Your changes were saved.</Alert>
              <Alert variant="warning" title="Careful">This action needs review.</Alert>
              <Alert variant="error" title="Something went wrong">Please try again.</Alert>
            </div>
          </Demo>

          <Demo title="Banner" note="A full-width message across a section, with an optional action.">
            <div className="w-full max-w-docs-panel-xl overflow-hidden rounded-card">
              <Banner variant="info" action={<Button size="sm" variant="tertiary">Review</Button>}>
                A new design token release is available.
              </Banner>
            </div>
          </Demo>

          <Demo title="Toast / Snackbar" note="A brief message in the corner that goes away on its own.">
            <ToastDemo />
          </Demo>

          <Demo title="Progress · Spinner · Skeleton" note="Three ways to show that something is loading.">
            <Field label="Progress (60%)">
              <Progress value={60} label="Upload progress" className="w-docs-field-narrow" />
            </Field>
            <Field label="Spinner">
              <Spinner />
            </Field>
            <Field label="Skeleton">
              <div className="flex w-docs-field-narrow flex-col gap-100">
                <Skeleton className="h-200 w-full" />
                <Skeleton className="h-200 w-4/5" />
                <Skeleton className="h-200 w-2/3" />
              </div>
            </Field>
          </Demo>

          <Demo title="Empty state" note="What to show when there's nothing here yet, and what to do next.">
            <EmptyState
              className="w-full max-w-docs-panel-md"
              icon={<Inbox className="size-icon-lg" />}
              title="No projects yet"
              description="When you add case studies they'll appear here."
              action={<Button size="sm">Add a project</Button>}
            />
          </Demo>

          <Demo title="Badge" note="A short status label. For categories, use Tag.">
            <div className="flex flex-wrap items-center gap-100">
              <Badge>Neutral</Badge>
              <Badge variant="accent">Accent</Badge>
              <Badge variant="success">Success</Badge>
              <Badge variant="warning">Warning</Badge>
              <Badge variant="error">Error</Badge>
            </div>
          </Demo>

          <Demo title="Tooltip" note="A short hint that appears on hover or keyboard focus.">
            <Tooltip content="More options">
              <IconButton aria-label="More options" variant="secondary">
                <MoreHorizontal className="size-icon-md" />
              </IconButton>
            </Tooltip>
          </Demo>

          <Demo title="Dialog / Modal" note="Focused tasks and confirmations in several sizes. Focus stays inside until it closes.">
            <div className="flex flex-wrap gap-150">
              {/* Informational */}
              <Dialog>
                <DialogTrigger asChild>
                  <Button variant="secondary" size="sm">Basic</Button>
                </DialogTrigger>
                <DialogContent className="max-w-dialog-md">
                  <DialogTitle>Dialog title</DialogTitle>
                  <DialogDescription className="mt-100">
                    Use a dialog for one focused task, or a message that needs the reader&apos;s full attention
                    before they move on. Keep the content short and the actions obvious.
                  </DialogDescription>
                  <div className="mt-300 flex justify-end">
                    <DialogClose asChild>
                      <Button size="sm">Got it</Button>
                    </DialogClose>
                  </div>
                </DialogContent>
              </Dialog>

              {/* Confirmation */}
              <Dialog>
                <DialogTrigger asChild>
                  <Button variant="secondary" size="sm">Confirmation</Button>
                </DialogTrigger>
                <DialogContent className="max-w-dialog-md">
                  <DialogTitle>Publish changes?</DialogTitle>
                  <DialogDescription className="mt-100">
                    Your draft will go live immediately and be visible to everyone. You can unpublish it later.
                  </DialogDescription>
                  <div className="mt-300 flex justify-end gap-150">
                    <DialogClose asChild>
                      <Button size="sm" variant="secondary">Cancel</Button>
                    </DialogClose>
                    <DialogClose asChild>
                      <Button size="sm">Publish</Button>
                    </DialogClose>
                  </div>
                </DialogContent>
              </Dialog>

              {/* Destructive */}
              <Dialog>
                <DialogTrigger asChild>
                  <Button variant="secondary" size="sm">Destructive</Button>
                </DialogTrigger>
                <DialogContent className="max-w-dialog-md">
                  <DialogTitle>Delete this item?</DialogTitle>
                  <DialogDescription className="mt-100">
                    This can&apos;t be undone. The item and everything in it will be permanently removed.
                  </DialogDescription>
                  <div className="mt-300 flex justify-end gap-150">
                    <DialogClose asChild>
                      <Button size="sm" variant="secondary">Cancel</Button>
                    </DialogClose>
                    <DialogClose asChild>
                      <Button size="sm" variant="danger">Delete</Button>
                    </DialogClose>
                  </div>
                </DialogContent>
              </Dialog>

              {/* Small */}
              <Dialog>
                <DialogTrigger asChild>
                  <Button variant="secondary" size="sm">Small</Button>
                </DialogTrigger>
                <DialogContent className="max-w-dialog-sm">
                  <DialogTitle>Quick note</DialogTitle>
                  <DialogDescription className="mt-100">
                    A compact dialog (max-w-dialog-sm) for a short message or a single confirmation.
                  </DialogDescription>
                  <div className="mt-300 flex justify-end">
                    <DialogClose asChild>
                      <Button size="sm">OK</Button>
                    </DialogClose>
                  </div>
                </DialogContent>
              </Dialog>

              {/* Large */}
              <Dialog>
                <DialogTrigger asChild>
                  <Button variant="secondary" size="sm">Large</Button>
                </DialogTrigger>
                <DialogContent className="max-w-dialog-2xl">
                  <DialogTitle>Large dialog</DialogTitle>
                  <DialogDescription className="mt-100">
                    A wider panel (max-w-dialog-2xl) for richer content, like a form, a comparison, or a preview.
                  </DialogDescription>
                  <div className="mt-200 grid grid-cols-1 gap-150 sm:grid-cols-2">
                    <div className="rounded-card border border-border-default bg-background-surface-subtle/50 p-200 text-body-sm text-text-secondary">
                      Column one. Drop any content here.
                    </div>
                    <div className="rounded-card border border-border-default bg-background-surface-subtle/50 p-200 text-body-sm text-text-secondary">
                      Column two. The panel grows to fit.
                    </div>
                  </div>
                  <div className="mt-300 flex justify-end">
                    <DialogClose asChild>
                      <Button size="sm">Done</Button>
                    </DialogClose>
                  </div>
                </DialogContent>
              </Dialog>

              {/* Scrolling body (fixed title + footer) */}
              <Dialog>
                <DialogTrigger asChild>
                  <Button variant="secondary" size="sm">Scrollable</Button>
                </DialogTrigger>
                <DialogContent className="max-w-dialog">
                  <DialogTitle>Terms of service</DialogTitle>
                  <DialogDescription className="mt-100">Review the details below before you continue.</DialogDescription>
                  <div className="mt-200 max-h-[45vh] space-y-150 overflow-y-auto pr-50 text-body-sm text-text-secondary">
                    <p>
                      This is placeholder content standing in for a long agreement or policy. It exists only to
                      show how a dialog behaves when its body is taller than the space available.
                    </p>
                    <p>
                      The title and the footer actions stay put while this middle section scrolls, so the
                      primary buttons are always reachable without hunting for them.
                    </p>
                    <p>
                      Each paragraph here is generic filler. Swap it for real terms, release notes, or anything
                      that runs long enough to need its own scroll area.
                    </p>
                    <p>
                      Keeping the scroll inside the body rather than the whole panel is the pattern most design
                      systems reach for. Context stays visible at the top and bottom.
                    </p>
                    <p>
                      On small screens the dialog also caps its height to the viewport, so nothing spills off
                      the edges and the close control stays in reach.
                    </p>
                    <p>When you have read enough, use the actions below. Both simply close this demo dialog.</p>
                  </div>
                  <div className="mt-300 flex justify-end gap-150">
                    <DialogClose asChild>
                      <Button size="sm" variant="secondary">Decline</Button>
                    </DialogClose>
                    <DialogClose asChild>
                      <Button size="sm">Accept</Button>
                    </DialogClose>
                  </div>
                </DialogContent>
              </Dialog>
            </div>
          </Demo>
        </Category>

        {/* ---------------- CONTENT & LAYOUT ---------------- */}
        <Category title="Content & layout">
          <Demo title="Card" note="A surface for grouping content. It lifts on hover.">
            <div className="grid w-full grid-cols-1 gap-300 sm:max-w-docs-panel-xl sm:grid-cols-2">
              <Card>
                <CardBody>
                  <p className="text-body-sm text-text-secondary">Default elevation</p>
                </CardBody>
              </Card>
              <Card className="border-border-strong shadow-modal">
                <CardBody>
                  <p className="text-body-sm text-text-secondary">Hovered elevation</p>
                </CardBody>
              </Card>
            </div>
          </Demo>

          <Demo title="Tag" note="Labels a category. Filter tags switch on and off.">
            <div className="flex flex-wrap items-center gap-150">
              <Tag variant="neutral">Neutral</Tag>
              <Tag variant="accent">Accent</Tag>
              <FilterTag active={false}>Filter — default</FilterTag>
              <FilterTag active>Filter — active</FilterTag>
            </div>
          </Demo>
        </Category>

        {/* ---------------- ICONOGRAPHY ---------------- */}
        <Category title="Iconography">
          <Demo title="Lucide" note="The general-purpose icon set (lucide-react).">
            <div className="flex flex-wrap items-center gap-200 text-text-primary">
              {LUCIDE.map((Icon, i) => (
                <Icon key={i} className="size-icon-md" aria-hidden="true" />
              ))}
            </div>
          </Demo>

          <Demo title="Material" note="Material Symbols, outlined, for icons Lucide doesn't have.">
            <div className="flex flex-wrap items-center gap-200 text-text-primary" style={{ fontSize: 24 }}>
              {MATERIAL.map((n) => (
                <MaterialIcon key={n} name={n} />
              ))}
            </div>
          </Demo>
        </Category>
      </div>
    </TooltipProvider>
  );
}
