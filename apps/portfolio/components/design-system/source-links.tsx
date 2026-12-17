import { Download } from "lucide-react";
import { cn } from "@/lib/utils";
import { sourceHref, UTILS_SOURCE_HREF } from "./downloads";

/** Download links for the real component files an example imports, plus the cn() helper they share. */
export function SourceLinks({ modules, className }: { modules: string[]; className?: string }) {
  if (!modules.length) return null;
  const link =
    "focus-ring inline-flex items-center gap-75 rounded-control border border-border-default bg-background-surface px-125 py-50 font-mono text-caption text-text-primary transition-colors duration-fast hover:bg-background-surface-subtle";
  return (
    <ul aria-label="Download component source" className={cn("flex flex-wrap gap-100", className)}>
      {modules.map((m) => (
        <li key={m}>
          <a href={sourceHref(m)} download={`${m}.tsx`} className={link}>
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            {m}.tsx
          </a>
        </li>
      ))}
      <li>
        <a href={UTILS_SOURCE_HREF} download="utils.ts" className={link}>
          <Download className="h-3.5 w-3.5" aria-hidden="true" />
          utils.ts
        </a>
      </li>
    </ul>
  );
}
