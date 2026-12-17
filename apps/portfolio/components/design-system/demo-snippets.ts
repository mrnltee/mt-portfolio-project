/**
 * One runnable example per component on /design-system. Each is a complete TSX module whose default
 * export renders the example, so the same text is shown in the Code tab, runs in the sandbox
 * (/design-system/sandbox) and downloads as a .tsx file.
 *
 * Keys MUST match the <Demo title="…"> values (and the titles in component-toc.ts). Imports may only
 * name modules the sandbox provides (see components/design-system/sandbox/registry.ts).
 */
export const DEMO_SNIPPETS: Record<string, string> = {
  /* ---------------- Buttons & actions ---------------- */
  Button: `import { Button } from "@/components/ui/button";

export default function Example() {
  return (
    <div className="flex flex-wrap items-center gap-150">
      <Button variant="primary">Primary</Button>
      <Button variant="secondary">Secondary</Button>
      <Button variant="tertiary">Tertiary</Button>
      <Button variant="danger">Danger</Button>
      <Button variant="ghost">Ghost</Button>
      <Button variant="link">Link</Button>
      <Button size="sm">Small</Button>
      <Button disabled>Disabled</Button>
    </div>
  );
}`,

  "Icon button": `import { IconButton } from "@/components/ui/icon-button";
import { Bell, Settings, Plus } from "lucide-react";

export default function Example() {
  // Icon-only buttons need an aria-label.
  return (
    <div className="flex items-center gap-150">
      <IconButton aria-label="Notifications" variant="ghost">
        <Bell className="size-icon-md" />
      </IconButton>
      <IconButton aria-label="Settings" variant="secondary">
        <Settings className="size-icon-md" />
      </IconButton>
      <IconButton aria-label="Add" variant="primary">
        <Plus className="size-icon-md" />
      </IconButton>
    </div>
  );
}`,

  "Button group": `import { ButtonGroup } from "@/components/ui/button-group";
import { Button } from "@/components/ui/button";

export default function Example() {
  return (
    <ButtonGroup>
      <Button variant="ghost" size="sm">Day</Button>
      <Button variant="ghost" size="sm">Week</Button>
      <Button variant="ghost" size="sm">Month</Button>
    </ButtonGroup>
  );
}`,

  "Segmented control": `import { useState } from "react";
import { SegmentedControl } from "@/components/ui/segmented-control";

export default function Example() {
  const [range, setRange] = useState("day");
  return (
    <SegmentedControl
      aria-label="Range"
      value={range}
      onValueChange={setRange}
      options={[
        { label: "Day", value: "day" },
        { label: "Week", value: "week" },
        { label: "Month", value: "month" },
      ]}
    />
  );
}`,

  "Menu (dropdown)": `import { Button } from "@/components/ui/button";
import {
  DropdownMenu, DropdownMenuTrigger, DropdownMenuContent,
  DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";
import { Pencil, Copy, Trash2 } from "lucide-react";

export default function Example() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="secondary" size="sm">Actions</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start">
        <DropdownMenuLabel>Manage</DropdownMenuLabel>
        <DropdownMenuItem><Pencil className="size-icon-sm" /> Edit</DropdownMenuItem>
        <DropdownMenuItem><Copy className="size-icon-sm" /> Duplicate</DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem className="text-feedback-error">
          <Trash2 className="size-icon-sm" /> Delete
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}`,

  Toolbar: `import { Toolbar, ToolbarButton, ToolbarSeparator } from "@/components/ui/toolbar";
import { Bold, Italic, Underline, AlignLeft, AlignCenter } from "lucide-react";

export default function Example() {
  // Arrow keys move between buttons (roving focus).
  return (
    <Toolbar aria-label="Formatting">
      <ToolbarButton aria-label="Bold"><Bold className="size-icon-sm" /></ToolbarButton>
      <ToolbarButton aria-label="Italic"><Italic className="size-icon-sm" /></ToolbarButton>
      <ToolbarButton aria-label="Underline"><Underline className="size-icon-sm" /></ToolbarButton>
      <ToolbarSeparator />
      <ToolbarButton aria-label="Align left"><AlignLeft className="size-icon-sm" /></ToolbarButton>
      <ToolbarButton aria-label="Align center"><AlignCenter className="size-icon-sm" /></ToolbarButton>
    </Toolbar>
  );
}`,

  /* ---------------- Input & form controls ---------------- */
  "Text input": `import { Input, Label } from "@/components/ui/input";

export default function Example() {
  return (
    <div className="grid w-full max-w-docs-panel-sm gap-200">
      <div>
        <Label htmlFor="email">Email</Label>
        <Input id="email" type="email" placeholder="you@example.com" />
      </div>
      <div>
        {/* aria-invalid drives the red border, ring and surface. */}
        <Label htmlFor="email-error">Error</Label>
        <Input id="email-error" aria-invalid="true" defaultValue="not-an-email" />
      </div>
      <div>
        <Label htmlFor="email-disabled">Disabled</Label>
        <Input id="email-disabled" disabled placeholder="Disabled" />
      </div>
    </div>
  );
}`,

  Textarea: `import { Textarea } from "@/components/ui/input";

export default function Example() {
  return <Textarea aria-label="Message" placeholder="Write a message…" className="w-full max-w-docs-panel-md" />;
}`,

  "Form field": `import { FormField } from "@/components/ui/form-field";
import { Input } from "@/components/ui/input";

export default function Example() {
  // FormField wires the label, hint and error to the control through render props.
  return (
    <div className="grid w-full max-w-docs-panel-sm gap-300">
      <FormField label="Work email" hint="Used only for role inquiries." required>
        {(props) => <Input placeholder="you@company.com" {...props} />}
      </FormField>
      <FormField label="Work email" error="Enter a valid email address.">
        {(props) => <Input defaultValue="not-an-email" {...props} />}
      </FormField>
    </div>
  );
}`,

  "Search field": `import { SearchField } from "@/components/ui/search-field";

export default function Example() {
  return <SearchField aria-label="Search" placeholder="Search…" className="w-docs-field" />;
}`,

  Select: `import { FormField } from "@/components/ui/form-field";
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "@/components/ui/select";

export default function Example() {
  return (
    <FormField label="Design tool" className="w-docs-field-narrow">
      {(props) => (
        <Select defaultValue="figma">
          <SelectTrigger {...props}>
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
  );
}`,

  "Combobox / Autocomplete": `import { useState } from "react";
import { FormField } from "@/components/ui/form-field";
import { Combobox } from "@/components/ui/combobox";

const TOOLS = [
  { label: "Figma", value: "figma" },
  { label: "Sketch", value: "sketch" },
  { label: "Framer", value: "framer" },
  { label: "Penpot", value: "penpot" },
];

export default function Example() {
  const [tool, setTool] = useState<string>();
  return (
    <FormField label="Tool" className="w-docs-field">
      {(props) => (
        <Combobox {...props} options={TOOLS} value={tool} onValueChange={setTool} placeholder="Select a tool" />
      )}
    </FormField>
  );
}`,

  "Checkbox · Radio · Switch": `import { Checkbox } from "@/components/ui/checkbox";
import { Radio } from "@/components/ui/radio";
import { Switch } from "@/components/ui/switch";

export default function Example() {
  return (
    <div className="flex flex-wrap items-center gap-400">
      <div className="flex items-center gap-150">
        <Checkbox aria-label="Unchecked" />
        <Checkbox aria-label="Checked" defaultChecked />
        <Checkbox aria-label="Disabled" disabled />
      </div>
      <div className="flex items-center gap-150">
        <Radio name="plan" aria-label="Monthly" defaultChecked />
        <Radio name="plan" aria-label="Yearly" />
      </div>
      <div className="flex items-center gap-150">
        <Switch aria-label="Off" />
        <Switch aria-label="On" defaultChecked />
      </div>
    </div>
  );
}`,

  Slider: `import { Slider } from "@/components/ui/slider";

export default function Example() {
  return <Slider aria-label="Volume" defaultValue={[40]} max={100} step={1} className="w-docs-field" />;
}`,

  "Date picker": `import { useState } from "react";
import { DatePicker } from "@/components/ui/date-picker";

export default function Example() {
  const [date, setDate] = useState<Date>();
  return <DatePicker value={date} onChange={setDate} />;
}`,

  "File upload": `import { FileUpload } from "@/components/ui/file-upload";

export default function Example() {
  // Click to browse, or drag and drop files onto it.
  return <FileUpload multiple className="w-full max-w-docs-panel-md" />;
}`,

  /* ---------------- Navigation ---------------- */
  "Nav link": `import { NavLink } from "@/components/ui/nav-link";

export default function Example() {
  // Sets aria-current="page" and the active colour on the current route.
  return (
    <nav aria-label="Example" className="flex gap-300">
      <NavLink href="/case-studies">Work</NavLink>
      <NavLink href="/about">About</NavLink>
      <NavLink href="/design-system">Design system</NavLink>
    </nav>
  );
}`,

  Tabs: `import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";

export default function Example() {
  return (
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
  );
}`,

  Breadcrumb: `import { Breadcrumb } from "@/components/ui/breadcrumb";

export default function Example() {
  // The last item has no href: it is the current page.
  return (
    <Breadcrumb
      items={[
        { label: "Home", href: "/" },
        { label: "Case studies", href: "/case-studies" },
        { label: "Extractly — Document AI" },
      ]}
    />
  );
}`,

  Pagination: `import { useState } from "react";
import { Pagination } from "@/components/ui/pagination";

export default function Example() {
  const [page, setPage] = useState(2);
  return <Pagination page={page} pageCount={5} onPageChange={setPage} />;
}`,

  Stepper: `import { Stepper } from "@/components/ui/stepper";

export default function Example() {
  return <Stepper steps={[{ label: "Account" }, { label: "Profile" }, { label: "Review" }]} current={1} />;
}`,

  "Side nav": `import { SideNav } from "@/components/ui/side-nav";
import { Home, Layers, Palette, Mail } from "lucide-react";

export default function Example() {
  // Highlights the item that matches the current route.
  return (
    <SideNav
      items={[
        { label: "Home", href: "/", icon: Home },
        { label: "Case studies", href: "/case-studies", icon: Layers },
        { label: "Design system", href: "/design-system", icon: Palette },
        { label: "Contact", href: "/contact", icon: Mail },
      ]}
    />
  );
}`,

  "Link list": `import { LinkList } from "@/components/ui/link-list";

export default function Example() {
  return (
    <LinkList
      className="w-full max-w-docs-panel-md"
      items={[
        { label: "Case studies", href: "/case-studies", description: "Full project write-ups" },
        { label: "Design system", href: "/design-system", description: "Tokens & components" },
        { label: "Contact", href: "/contact", description: "Get in touch" },
      ]}
    />
  );
}`,

  /* ---------------- Feedback & status ---------------- */
  "Inline alert": `import { Alert } from "@/components/ui/alert";

export default function Example() {
  return (
    <div className="flex w-full max-w-docs-panel-lg flex-col gap-150">
      <Alert variant="info" title="Heads up">This is an informational message.</Alert>
      <Alert variant="success" title="Saved">Your changes were saved.</Alert>
      <Alert variant="warning" title="Careful">This action needs review.</Alert>
      <Alert variant="error" title="Something went wrong">Please try again.</Alert>
    </div>
  );
}`,

  Banner: `import { Banner } from "@/components/ui/banner";
import { Button } from "@/components/ui/button";

export default function Example() {
  return (
    <div className="w-full max-w-docs-panel-xl overflow-hidden rounded-card">
      <Banner variant="info" action={<Button size="sm" variant="tertiary">Review</Button>}>
        A new design token release is available.
      </Banner>
    </div>
  );
}`,

  "Toast / Snackbar": `import { Button } from "@/components/ui/button";
import { useToast } from "@/components/ui/toast";

// <Toaster> is mounted once in the app layout.
export default function Example() {
  const { toast } = useToast();
  return (
    <div className="flex flex-wrap gap-150">
      <Button
        size="sm"
        variant="secondary"
        onClick={() => toast({ title: "Saved", description: "Your changes were saved.", variant: "success" })}
      >
        Show success
      </Button>
      <Button
        size="sm"
        variant="secondary"
        onClick={() => toast({ title: "Upload failed", description: "Please try again.", variant: "error" })}
      >
        Show error
      </Button>
    </div>
  );
}`,

  "Progress · Spinner · Skeleton": `import { Progress } from "@/components/ui/progress";
import { Spinner } from "@/components/ui/spinner";
import { Skeleton } from "@/components/ui/skeleton";

export default function Example() {
  return (
    <div className="flex flex-wrap items-center gap-500">
      <Progress value={60} label="Upload progress" className="w-docs-field-narrow" />
      <Spinner />
      <div className="flex w-docs-field-narrow flex-col gap-100">
        <Skeleton className="h-200 w-full" />
        <Skeleton className="h-200 w-4/5" />
        <Skeleton className="h-200 w-2/3" />
      </div>
    </div>
  );
}`,

  "Empty state": `import { EmptyState } from "@/components/ui/empty-state";
import { Button } from "@/components/ui/button";
import { Inbox } from "lucide-react";

export default function Example() {
  return (
    <EmptyState
      className="w-full max-w-docs-panel-md"
      icon={<Inbox className="size-icon-lg" />}
      title="No projects yet"
      description="When you add case studies they'll appear here."
      action={<Button size="sm">Add a project</Button>}
    />
  );
}`,

  Badge: `import { Badge } from "@/components/ui/badge";

export default function Example() {
  return (
    <div className="flex flex-wrap items-center gap-100">
      <Badge>Neutral</Badge>
      <Badge variant="accent">Accent</Badge>
      <Badge variant="success">Success</Badge>
      <Badge variant="warning">Warning</Badge>
      <Badge variant="error">Error</Badge>
    </div>
  );
}`,

  Tooltip: `import { Tooltip, TooltipProvider } from "@/components/ui/tooltip";
import { IconButton } from "@/components/ui/icon-button";
import { MoreHorizontal } from "lucide-react";

export default function Example() {
  return (
    <TooltipProvider delayDuration={200}>
      <Tooltip content="More options">
        <IconButton aria-label="More options" variant="secondary">
          <MoreHorizontal className="size-icon-md" />
        </IconButton>
      </Tooltip>
    </TooltipProvider>
  );
}`,

  "Dialog / Modal": `import { Button } from "@/components/ui/button";
import {
  Dialog, DialogTrigger, DialogContent, DialogTitle, DialogDescription, DialogClose,
} from "@/components/ui/dialog";

export default function Example() {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="secondary" size="sm">Delete item</Button>
      </DialogTrigger>
      <DialogContent className="max-w-dialog-md">
        <DialogTitle>Delete this item?</DialogTitle>
        <DialogDescription className="mt-100">
          This can't be undone. The item and everything in it will be permanently removed.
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
  );
}`,

  /* ---------------- Content & layout ---------------- */
  Card: `import { Card, CardBody } from "@/components/ui/card";

export default function Example() {
  return (
    <Card className="w-full max-w-docs-panel-xs">
      <CardBody>
        <p className="font-semibold text-text-primary">Card title</p>
        <p className="mt-50 text-body-sm text-text-secondary">Supporting text sits on the surface colour.</p>
      </CardBody>
    </Card>
  );
}`,

  Tag: `import { useState } from "react";
import { Tag, FilterTag } from "@/components/ui/tag";

export default function Example() {
  const [active, setActive] = useState(true);
  return (
    <div className="flex flex-wrap items-center gap-150">
      <Tag variant="neutral">Neutral</Tag>
      <Tag variant="accent">Accent</Tag>
      {/* Filter tags toggle a filter on and off. */}
      <FilterTag active={active} onClick={() => setActive((a) => !a)}>
        Fintech
      </FilterTag>
    </div>
  );
}`,

  /* ---------------- Iconography ---------------- */
  Lucide: `import { Home, Search, Settings, Bell, Heart, Star } from "lucide-react";

export default function Example() {
  // Decorative icons are hidden from assistive tech.
  return (
    <div className="flex items-center gap-200 text-text-primary">
      <Home className="size-icon-md" aria-hidden="true" />
      <Search className="size-icon-md" aria-hidden="true" />
      <Settings className="size-icon-md" aria-hidden="true" />
      <Bell className="size-icon-md" aria-hidden="true" />
      <Heart className="size-icon-md" aria-hidden="true" />
      <Star className="size-icon-md" aria-hidden="true" />
    </div>
  );
}`,

  Material: `import { MaterialIcon } from "@/components/ui/material-icon";

export default function Example() {
  return (
    <div className="flex items-center gap-200 text-h3 text-text-primary">
      <MaterialIcon name="home" />
      <MaterialIcon name="search" />
      <MaterialIcon name="settings" />
      <MaterialIcon name="favorite" />
    </div>
  );
}`,
};

/** The ui component modules a snippet imports, e.g. ["button", "dropdown-menu"]. Drives the source downloads. */
export function uiModulesOf(snippet: string): string[] {
  return [...new Set([...snippet.matchAll(/from "@\/components\/ui\/([\w-]+)"/g)].map((m) => m[1]))];
}

/** "Menu (dropdown)" → "MenuDropdownExample.tsx" */
export function exampleFileName(title: string): string {
  const pascal = title
    .split(/[^A-Za-z0-9]+/)
    .filter(Boolean)
    .map((w) => w[0].toUpperCase() + w.slice(1))
    .join("");
  return `${pascal}Example.tsx`;
}
