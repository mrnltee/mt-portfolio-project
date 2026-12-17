"use client";

import { useId, useState } from "react";
import type { AriaAttributes } from "react";
import { Command } from "cmdk";
import { Check, ChevronsUpDown } from "lucide-react";
import { Popover, PopoverTrigger, PopoverContent } from "./popover";
import { cn } from "@/lib/utils";

export interface ComboboxOption {
  label: string;
  value: string;
}

/** Props that let a label name the trigger, e.g. FormField's `{ id, aria-describedby, aria-invalid }`. */
type TriggerA11yProps = Pick<AriaAttributes, "aria-label" | "aria-labelledby" | "aria-describedby" | "aria-invalid"> & { id?: string };

/**
 * Autocomplete/combobox: Radix Popover + cmdk for accessible type-to-filter.
 * The trigger needs an accessible name: wrap it in <FormField> and spread its props, or pass `aria-label`.
 */
export function Combobox({
  options,
  value,
  onValueChange,
  placeholder = "Select…",
  searchPlaceholder = "Search…",
  emptyText = "No results.",
  className,
  ...a11y
}: TriggerA11yProps & {
  options: ComboboxOption[];
  value?: string;
  onValueChange?: (value: string) => void;
  placeholder?: string;
  searchPlaceholder?: string;
  emptyText?: string;
  className?: string;
}) {
  const [open, setOpen] = useState(false);
  const listboxId = useId();
  const selected = options.find((o) => o.value === value);

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <button
          type="button"
          role="combobox"
          aria-expanded={open}
          aria-controls={listboxId}
          aria-haspopup="listbox"
          {...a11y}
          className={cn(
            "focus-ring inline-flex h-control-md w-full items-center justify-between gap-100 rounded-field border border-border-default bg-background-surface px-175 text-body transition-colors hover:border-border-strong",
            selected ? "text-text-primary" : "text-text-tertiary",
            className,
          )}
        >
          {selected ? selected.label : placeholder}
          <ChevronsUpDown className="size-icon-sm shrink-0 text-text-tertiary" />
        </button>
      </PopoverTrigger>
      <PopoverContent className="w-[var(--radix-popover-trigger-width)] p-0">
        <Command className="w-full">
          <div className="border-b border-border-default px-100">
            <Command.Input
              placeholder={searchPlaceholder}
              className="h-500 w-full bg-transparent text-body-sm text-text-primary outline-none placeholder:text-text-tertiary"
            />
          </div>
          <Command.List id={listboxId} className="max-h-listbox overflow-auto p-50">
            <Command.Empty className="px-125 py-300 text-center text-body-sm text-text-secondary">{emptyText}</Command.Empty>
            {options.map((o) => (
              <Command.Item
                key={o.value}
                value={o.label}
                onSelect={() => {
                  onValueChange?.(o.value);
                  setOpen(false);
                }}
                className="flex cursor-pointer items-center justify-between rounded-field px-125 py-75 text-body-sm text-text-primary data-[selected=true]:bg-background-surface-subtle"
              >
                {o.label}
                {value === o.value && <Check className="size-icon-sm text-action-primary" />}
              </Command.Item>
            ))}
          </Command.List>
        </Command>
      </PopoverContent>
    </Popover>
  );
}
