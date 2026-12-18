import { forwardRef } from "react";
import type { InputHTMLAttributes } from "react";
import { Search } from "lucide-react";
import { cn } from "@/lib/utils";

export type SearchFieldProps = Omit<InputHTMLAttributes<HTMLInputElement>, "type">;

/** Text input with a leading search icon (native type="search"). */
export const SearchField = forwardRef<HTMLInputElement, SearchFieldProps>(({ className, ...props }, ref) => (
  <div className="relative">
    <Search
      aria-hidden="true"
      className="pointer-events-none absolute left-150 top-1/2 size-icon-sm -translate-y-1/2 text-text-tertiary"
    />
    <input
      ref={ref}
      type="search"
      className={cn(
        "focus-ring w-full rounded-field border border-border-default bg-background-surface py-125 pl-450 pr-175 text-body text-text-primary transition-colors placeholder:text-text-tertiary hover:border-border-strong",
        className,
      )}
      {...props}
    />
  </div>
));
SearchField.displayName = "SearchField";
