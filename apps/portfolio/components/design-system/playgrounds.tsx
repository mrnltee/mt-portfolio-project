"use client";

import { useId, useState } from "react";
import type { ReactNode } from "react";
import { Download } from "lucide-react";
import { Alert } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { FormField } from "@/components/ui/form-field";
import { Input, Label } from "@/components/ui/input";
import { SegmentedControl } from "@/components/ui/segmented-control";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Tag } from "@/components/ui/tag";
import { CodeBlock } from "./code-block";

/* ------------------------------------------------------------------ */
/* Definitions                                                         */
/* ------------------------------------------------------------------ */

type Values = Record<string, string | boolean>;
type Control =
  | { kind: "choice"; name: string; label: string; options: string[]; initial: string }
  | { kind: "toggle"; name: string; label: string; initial: boolean }
  | { kind: "text"; name: string; label: string; initial: string };

interface Playground {
  controls: Control[];
  render: (v: Values) => ReactNode;
  code: (v: Values) => string;
}

/** Attribute for generated JSX; omitted when it equals the component's default. */
function attr(name: string, value: string | boolean, fallback?: string | boolean) {
  if (value === fallback || value === "" || value === false) return "";
  if (value === true) return ` ${name}`;
  return /["{}]/.test(value) ? ` ${name}={${JSON.stringify(value)}}` : ` ${name}="${value}"`;
}
/** Text as a JSX child, wrapped in an expression when it contains characters JSX would read as syntax. */
const jsxText = (s: string) => (/[{}<>]/.test(s) ? `{${JSON.stringify(s)}}` : s);
const str = (v: Values, k: string) => String(v[k]);

const asModule = (imports: string[], body: string) => `${imports.join("\n")}

export default function Example() {
  return ${body};
}`;

export const PLAYGROUNDS: Record<string, Playground> = {
  Button: {
    controls: [
      { kind: "choice", name: "variant", label: "Variant", options: ["primary", "secondary", "tertiary", "danger", "ghost", "link"], initial: "primary" },
      { kind: "choice", name: "size", label: "Size", options: ["sm", "md"], initial: "md" },
      { kind: "text", name: "label", label: "Label", initial: "Save changes" },
      { kind: "toggle", name: "icon", label: "Leading icon", initial: false },
      { kind: "toggle", name: "disabled", label: "Disabled", initial: false },
    ],
    render: (v) => (
      <Button variant={str(v, "variant") as "primary"} size={str(v, "size") as "md"} disabled={v.disabled === true}>
        {v.icon === true && <Download className="size-icon-sm" aria-hidden="true" />}
        {str(v, "label")}
      </Button>
    ),
    code: (v) => {
      const open = `<Button${attr("variant", v.variant, "primary")}${attr("size", v.size, "md")}${attr("disabled", v.disabled)}>`;
      const label = jsxText(str(v, "label"));
      const imports = ['import { Button } from "@/components/ui/button";'];
      if (v.icon !== true) return asModule(imports, `${open}${label}</Button>`);
      imports.push('import { Download } from "lucide-react";');
      return asModule(imports, `(\n    ${open}\n      <Download className="size-icon-sm" aria-hidden="true" />\n      ${label}\n    </Button>\n  )`);
    },
  },

  Badge: {
    controls: [
      { kind: "choice", name: "variant", label: "Variant", options: ["neutral", "accent", "success", "warning", "error"], initial: "success" },
      { kind: "text", name: "label", label: "Label", initial: "Published" },
    ],
    render: (v) => <Badge variant={str(v, "variant") as "neutral"}>{str(v, "label")}</Badge>,
    code: (v) =>
      asModule(['import { Badge } from "@/components/ui/badge";'], `<Badge${attr("variant", v.variant, "neutral")}>${jsxText(str(v, "label"))}</Badge>`),
  },

  "Inline alert": {
    controls: [
      { kind: "choice", name: "variant", label: "Variant", options: ["info", "success", "warning", "error"], initial: "warning" },
      { kind: "text", name: "title", label: "Title", initial: "Unsaved changes" },
      { kind: "text", name: "message", label: "Message", initial: "Save before you leave this page." },
    ],
    render: (v) => (
      <Alert variant={str(v, "variant") as "info"} title={str(v, "title") || undefined} className="w-full max-w-docs-panel-md">
        {str(v, "message") || null}
      </Alert>
    ),
    code: (v) =>
      asModule(
        ['import { Alert } from "@/components/ui/alert";'],
        `(\n    <Alert${attr("variant", v.variant, "info")}${attr("title", v.title)}>\n      ${jsxText(str(v, "message"))}\n    </Alert>\n  )`,
      ),
  },

  "Form field": {
    controls: [
      { kind: "choice", name: "state", label: "State", options: ["default", "error", "disabled"], initial: "default" },
      { kind: "text", name: "label", label: "Label", initial: "Work email" },
      { kind: "text", name: "hint", label: "Hint", initial: "Used only for role inquiries." },
      { kind: "toggle", name: "required", label: "Required", initial: true },
    ],
    render: (v) => (
      <FormField
        label={str(v, "label") || "Label"}
        hint={str(v, "hint") || undefined}
        error={v.state === "error" ? "Enter a valid email address." : undefined}
        required={v.required === true}
        className="w-full max-w-docs-panel-xs"
      >
        {(p) => (
          <Input
            placeholder="you@company.com"
            defaultValue={v.state === "error" ? "not-an-email" : undefined}
            disabled={v.state === "disabled"}
            {...p}
          />
        )}
      </FormField>
    ),
    code: (v) => {
      const field = `<FormField${attr("label", str(v, "label") || "Label")}${attr("hint", v.hint)}${attr("error", v.state === "error" ? "Enter a valid email address." : "")}${attr("required", v.required)}>`;
      const input = `<Input placeholder="you@company.com"${v.state === "error" ? ' defaultValue="not-an-email"' : ""}${v.state === "disabled" ? " disabled" : ""} {...props} />`;
      return asModule(
        ['import { FormField } from "@/components/ui/form-field";', 'import { Input } from "@/components/ui/input";'],
        `(\n    ${field}\n      {(props) => ${input}}\n    </FormField>\n  )`,
      );
    },
  },

  Tag: {
    controls: [
      { kind: "choice", name: "variant", label: "Variant", options: ["neutral", "accent"], initial: "accent" },
      { kind: "choice", name: "size", label: "Size", options: ["sm", "md"], initial: "sm" },
      { kind: "text", name: "label", label: "Label", initial: "Fintech" },
    ],
    render: (v) => (
      <Tag variant={str(v, "variant") as "neutral"} size={str(v, "size") as "sm"}>
        {str(v, "label")}
      </Tag>
    ),
    code: (v) =>
      asModule(['import { Tag } from "@/components/ui/tag";'], `<Tag${attr("variant", v.variant, "neutral")}${attr("size", v.size, "sm")}>${jsxText(str(v, "label"))}</Tag>`),
  },
};

/* ------------------------------------------------------------------ */
/* UI                                                                  */
/* ------------------------------------------------------------------ */

function ControlField({ control, value, onChange }: { control: Control; value: string | boolean; onChange: (v: string | boolean) => void }) {
  const id = useId();
  if (control.kind === "toggle") {
    return (
      <div className="flex items-center justify-between gap-150">
        <label htmlFor={id} className="text-body-sm font-medium text-text-primary">
          {control.label}
        </label>
        <Switch id={id} checked={value === true} onChange={(e) => onChange(e.target.checked)} />
      </div>
    );
  }
  if (control.kind === "text") {
    return (
      <div>
        <Label htmlFor={id}>{control.label}</Label>
        <Input id={id} value={String(value)} onChange={(e) => onChange(e.target.value)} className="py-75 text-body-sm" />
      </div>
    );
  }
  // Up to three short options read best as a segmented control; longer lists use a select.
  return (
    <div>
      <p id={id} className="mb-75 text-body-sm font-medium text-text-primary">
        {control.label}
      </p>
      {control.options.length <= 3 ? (
        <SegmentedControl
          aria-label={control.label}
          value={String(value)}
          onValueChange={onChange}
          options={control.options.map((o) => ({ label: o, value: o }))}
        />
      ) : (
        <Select value={String(value)} onValueChange={onChange}>
          <SelectTrigger aria-labelledby={id} className="h-control-sm text-body-sm">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {control.options.map((o) => (
              <SelectItem key={o} value={o}>
                {o}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      )}
    </div>
  );
}

/**
 * Props playground for one component: change its props with real controls and watch the
 * component and its code update together. `stageTheme` lets the card's light/dark flip reach the stage.
 */
export function PlaygroundPanel({ title, stageTheme }: { title: string; stageTheme?: "light" | "dark" }) {
  const pg = PLAYGROUNDS[title];
  const [values, setValues] = useState<Values>(() => Object.fromEntries(pg.controls.map((c) => [c.name, c.initial])));
  const code = pg.code(values);

  return (
    <div>
      <div className="grid grid-cols-1 md:grid-cols-controls-end">
        <div
          data-theme={stageTheme}
          className="ds-preview-stage flex min-h-docs-stage-tall items-center justify-center bg-background-surface p-400 text-text-primary"
        >
          {pg.render(values)}
        </div>
        <fieldset className="space-y-200 border-t border-border-default p-250 md:border-l md:border-t-0">
          <legend className="sr-only">{title} props</legend>
          {pg.controls.map((c) => (
            <ControlField key={c.name} control={c} value={values[c.name]} onChange={(v) => setValues((prev) => ({ ...prev, [c.name]: v }))} />
          ))}
        </fieldset>
      </div>
      <div className="border-t border-border-default bg-background-surface-subtle">
        <CodeBlock code={code} label={`${title} playground`} />
      </div>
    </div>
  );
}
