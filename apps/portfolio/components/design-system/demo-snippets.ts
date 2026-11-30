/**
 * Usage snippets shown in each demo's "Code" tab on /design-system.
 * Keys MUST match the <Demo title="…"> values (and the titles in component-toc.ts).
 * Keep each snippet short: the import plus the smallest real usage, not the demo's layout code.
 */
export const DEMO_SNIPPETS: Record<string, string> = {
  /* ---------------- Buttons & actions ---------------- */
  Button: `import { Button } from "@/components/ui/button";

<Button variant="primary">Primary</Button>
<Button variant="secondary">Secondary</Button>
<Button variant="tertiary">Tertiary</Button>
<Button variant="danger">Danger</Button>
<Button variant="ghost">Ghost</Button>
<Button variant="link">Link</Button>

<Button size="sm">Small</Button>
<Button disabled>Disabled</Button>`,

  "Icon button": `import { IconButton } from "@/components/ui/icon-button";
import { Bell } from "lucide-react";

// Icon-only buttons need an aria-label.
<IconButton aria-label="Notifications" variant="ghost">
  <Bell className="h-5 w-5" />
</IconButton>`,

  "Button group": `import { ButtonGroup } from "@/components/ui/button-group";
import { Button } from "@/components/ui/button";

<ButtonGroup>
  <Button variant="ghost" size="sm">Day</Button>
  <Button variant="ghost" size="sm">Week</Button>
  <Button variant="ghost" size="sm">Month</Button>
</ButtonGroup>`,

  "Segmented control": `import { SegmentedControl } from "@/components/ui/segmented-control";

const [range, setRange] = useState("day");

<SegmentedControl
  aria-label="Range"
  value={range}
  onValueChange={setRange}
  options={[
    { label: "Day", value: "day" },
    { label: "Week", value: "week" },
    { label: "Month", value: "month" },
  ]}
/>`,

  "Menu (dropdown)": `import {
  DropdownMenu, DropdownMenuTrigger, DropdownMenuContent,
  DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";

<DropdownMenu>
  <DropdownMenuTrigger asChild>
    <Button variant="secondary" size="sm">Actions</Button>
  </DropdownMenuTrigger>
  <DropdownMenuContent align="start">
    <DropdownMenuLabel>Manage</DropdownMenuLabel>
    <DropdownMenuItem>Edit</DropdownMenuItem>
    <DropdownMenuItem>Duplicate</DropdownMenuItem>
    <DropdownMenuSeparator />
    <DropdownMenuItem className="text-feedback-error">Delete</DropdownMenuItem>
  </DropdownMenuContent>
</DropdownMenu>`,

  Toolbar: `import { Toolbar, ToolbarButton, ToolbarSeparator } from "@/components/ui/toolbar";

// Arrow keys move between buttons (roving focus).
<Toolbar aria-label="Formatting">
  <ToolbarButton aria-label="Bold"><Bold className="h-4 w-4" /></ToolbarButton>
  <ToolbarButton aria-label="Italic"><Italic className="h-4 w-4" /></ToolbarButton>
  <ToolbarSeparator />
  <ToolbarButton aria-label="Align left"><AlignLeft className="h-4 w-4" /></ToolbarButton>
</Toolbar>`,

  /* ---------------- Input & form controls ---------------- */
  "Text input": `import { Input, Label } from "@/components/ui/input";

<Label htmlFor="email">Email</Label>
<Input id="email" type="email" placeholder="you@example.com" />

// Error state: aria-invalid drives the red border, ring and surface.
<Input aria-invalid="true" defaultValue="not-an-email" />
<Input disabled placeholder="Disabled" />`,

  Textarea: `import { Textarea } from "@/components/ui/input";

<Textarea placeholder="Write a message…" />`,

  "Form field": `import { FormField } from "@/components/ui/form-field";
import { Input } from "@/components/ui/input";

// FormField wires the label, hint and error to the control via render props.
<FormField label="Work email" hint="Used only for role inquiries." required>
  {(props) => <Input placeholder="you@company.com" {...props} />}
</FormField>

<FormField label="Work email" error="Enter a valid email address.">
  {(props) => <Input defaultValue="not-an-email" {...props} />}
</FormField>`,

  "Search field": `import { SearchField } from "@/components/ui/search-field";

<SearchField placeholder="Search…" aria-label="Search" />`,

  Select: `import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "@/components/ui/select";

<FormField label="Design tool">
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
</FormField>`,

  "Combobox / Autocomplete": `import { Combobox } from "@/components/ui/combobox";

const [tool, setTool] = useState<string>();

<FormField label="Tool">
  {(props) => (
    <Combobox
      {...props}
      options={[{ label: "Figma", value: "figma" }, { label: "Framer", value: "framer" }]}
      value={tool}
      onValueChange={setTool}
      placeholder="Select a tool"
    />
  )}
</FormField>`,

  "Checkbox · Radio · Switch": `import { Checkbox } from "@/components/ui/checkbox";
import { Radio } from "@/components/ui/radio";
import { Switch } from "@/components/ui/switch";

<Checkbox aria-label="Accept terms" defaultChecked />
<Radio name="plan" aria-label="Monthly" defaultChecked />
<Radio name="plan" aria-label="Yearly" />
<Switch aria-label="Email notifications" />`,

  Slider: `import { Slider } from "@/components/ui/slider";

<Slider defaultValue={[40]} max={100} step={1} aria-label="Volume" />`,

  "Date picker": `import { DatePicker } from "@/components/ui/date-picker";

const [date, setDate] = useState<Date>();

<DatePicker value={date} onChange={setDate} />`,

  "File upload": `import { FileUpload } from "@/components/ui/file-upload";

// Click to browse, or drag and drop files onto it.
<FileUpload multiple />`,

  /* ---------------- Navigation ---------------- */
  "Nav link": `import { NavLink } from "@/components/ui/nav-link";

// Sets aria-current="page" and the active colour on the current route.
<NavLink href="/case-studies">Work</NavLink>`,

  Tabs: `import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";

<Tabs defaultValue="overview">
  <TabsList>
    <TabsTrigger value="overview">Overview</TabsTrigger>
    <TabsTrigger value="specs">Specs</TabsTrigger>
  </TabsList>
  <TabsContent value="overview">Overview panel content.</TabsContent>
  <TabsContent value="specs">Specs panel content.</TabsContent>
</Tabs>`,

  Breadcrumb: `import { Breadcrumb } from "@/components/ui/breadcrumb";

// The last item has no href: it is the current page.
<Breadcrumb
  items={[
    { label: "Home", href: "/" },
    { label: "Case studies", href: "/case-studies" },
    { label: "Extractly — Document AI" },
  ]}
/>`,

  Pagination: `import { Pagination } from "@/components/ui/pagination";

const [page, setPage] = useState(1);

<Pagination page={page} pageCount={5} onPageChange={setPage} />`,

  Stepper: `import { Stepper } from "@/components/ui/stepper";

<Stepper steps={[{ label: "Account" }, { label: "Profile" }, { label: "Review" }]} current={1} />`,

  "Side nav": `import { SideNav } from "@/components/ui/side-nav";
import { Home, Layers } from "lucide-react";

// Highlights the item that matches the current route.
<SideNav
  items={[
    { label: "Home", href: "/", icon: Home },
    { label: "Case studies", href: "/case-studies", icon: Layers },
  ]}
/>`,

  "Link list": `import { LinkList } from "@/components/ui/link-list";

<LinkList
  items={[
    { label: "Case studies", href: "/case-studies", description: "Full project write-ups" },
    { label: "Contact", href: "/contact", description: "Get in touch" },
  ]}
/>`,

  /* ---------------- Feedback & status ---------------- */
  "Inline alert": `import { Alert } from "@/components/ui/alert";

<Alert variant="info" title="Heads up">This is an informational message.</Alert>
<Alert variant="success" title="Saved">Your changes were saved.</Alert>
<Alert variant="warning" title="Careful">This action needs review.</Alert>
<Alert variant="error" title="Something went wrong">Please try again.</Alert>`,

  Banner: `import { Banner } from "@/components/ui/banner";

<Banner variant="info" action={<Button size="sm" variant="tertiary">Review</Button>}>
  A new design token release is available.
</Banner>`,

  "Toast / Snackbar": `import { useToast } from "@/components/ui/toast";

// <Toaster> is mounted once in the app layout.
const { toast } = useToast();

<Button onClick={() => toast({ title: "Saved", description: "Your changes were saved.", variant: "success" })}>
  Save
</Button>`,

  "Progress · Spinner · Skeleton": `import { Progress } from "@/components/ui/progress";
import { Spinner } from "@/components/ui/spinner";
import { Skeleton } from "@/components/ui/skeleton";

<Progress value={60} label="Upload progress" />
<Spinner />
<Skeleton className="h-4 w-full" />`,

  "Empty state": `import { EmptyState } from "@/components/ui/empty-state";
import { Inbox } from "lucide-react";

<EmptyState
  icon={<Inbox className="h-6 w-6" />}
  title="No projects yet"
  description="When you add case studies they'll appear here."
  action={<Button size="sm">Add a project</Button>}
/>`,

  Badge: `import { Badge } from "@/components/ui/badge";

<Badge>Neutral</Badge>
<Badge variant="accent">Accent</Badge>
<Badge variant="success">Success</Badge>
<Badge variant="warning">Warning</Badge>
<Badge variant="error">Error</Badge>`,

  Tooltip: `import { Tooltip, TooltipProvider } from "@/components/ui/tooltip";

<TooltipProvider delayDuration={200}>
  <Tooltip content="More options">
    <IconButton aria-label="More options" variant="secondary">
      <MoreHorizontal className="h-5 w-5" />
    </IconButton>
  </Tooltip>
</TooltipProvider>`,

  "Dialog / Modal": `import {
  Dialog, DialogTrigger, DialogContent, DialogTitle, DialogDescription, DialogClose,
} from "@/components/ui/dialog";

<Dialog>
  <DialogTrigger asChild>
    <Button variant="secondary">Delete item</Button>
  </DialogTrigger>
  <DialogContent className="max-w-md">
    <DialogTitle>Delete this item?</DialogTitle>
    <DialogDescription className="mt-2">This can't be undone.</DialogDescription>
    <div className="mt-6 flex justify-end gap-3">
      <DialogClose asChild><Button variant="secondary">Cancel</Button></DialogClose>
      <DialogClose asChild><Button variant="danger">Delete</Button></DialogClose>
    </div>
  </DialogContent>
</Dialog>`,

  /* ---------------- Content & layout ---------------- */
  Card: `import { Card, CardBody } from "@/components/ui/card";

<Card>
  <CardBody>
    <p className="text-body-sm text-text-secondary">Card content</p>
  </CardBody>
</Card>`,

  Tag: `import { Tag, FilterTag } from "@/components/ui/tag";

<Tag variant="neutral">Neutral</Tag>
<Tag variant="accent">Accent</Tag>

// Filter tags toggle a filter on and off.
<FilterTag active={isActive} onClick={toggle}>Fintech</FilterTag>`,

  /* ---------------- Iconography ---------------- */
  Lucide: `import { Home, Search, Settings } from "lucide-react";

// Decorative icons are hidden from assistive tech.
<Home className="h-5 w-5" aria-hidden="true" />`,

  Material: `import { MaterialIcon } from "@/components/ui/material-icon";

<MaterialIcon name="home" />`,
};
