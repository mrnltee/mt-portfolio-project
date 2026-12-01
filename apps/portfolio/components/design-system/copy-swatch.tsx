"use client";

import type { ReactNode } from "react";
import { useToast } from "@/components/ui/toast";
import { cn } from "@/lib/utils";

/** Copy a value and confirm with a toast (the toast region announces it to screen readers too). */
export function useCopy() {
  const { toast } = useToast();
  return async (value: string, what: string) => {
    try {
      await navigator.clipboard.writeText(value);
      toast({ title: `Copied ${what}`, description: value, variant: "success" });
    } catch {
      toast({ title: "Couldn't copy", description: `Select and copy it yourself: ${value}`, variant: "error" });
    }
  };
}

/**
 * One step of a primitive colour ramp. The whole column is the button: clicking copies the hex.
 * The step number is the main label (the ramp name is the heading above), so nothing truncates.
 */
export function RampSwatch({ ramp, step, hex }: { ramp: string; step: string; hex: string }) {
  const copy = useCopy();
  return (
    <button
      type="button"
      onClick={() => copy(hex, `${ramp}-${step}`)}
      aria-label={`${ramp} ${step}, ${hex}. Copy hex`}
      title={`Copy ${hex}`}
      className="focus-ring group flex min-w-0 flex-col items-stretch gap-1.5 rounded-field text-left"
    >
      <span
        aria-hidden="true"
        className="h-12 rounded-field border border-border-default transition-transform duration-fast ease-standard group-hover:-translate-y-0.5 group-hover:shadow-raised"
        style={{ backgroundColor: hex }}
      />
      <span aria-hidden="true" className="px-0.5 text-caption font-medium text-text-primary">
        {step}
      </span>
      <span aria-hidden="true" className="hidden truncate px-0.5 font-mono text-caption text-text-tertiary sm:block">
        {hex.replace("#", "")}
      </span>
    </button>
  );
}

/** Inline value that copies itself when clicked (token names, hex values in the semantic table). */
export function CopyValue({ value, what, children, className }: { value: string; what: string; children?: ReactNode; className?: string }) {
  const copy = useCopy();
  return (
    <button
      type="button"
      onClick={() => copy(value, what)}
      title={`Copy ${value}`}
      className={cn(
        "focus-ring -mx-1 rounded-control px-1 py-0.5 text-left transition-colors duration-fast hover:bg-background-surface-subtle hover:text-text-primary",
        className,
      )}
    >
      {children ?? value}
    </button>
  );
}
