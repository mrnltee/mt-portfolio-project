import { cn } from "@/lib/utils";

/**
 * Figma-style frame name shown on a screenshot ("autosweep / home.png"). Purely decorative:
 * it is aria-hidden, and the image keeps its own alt text.
 */
export function FrameLabel({ children, className }: { children: string; className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "pointer-events-none inline-flex min-w-0 max-w-full items-center gap-75 rounded-pill border border-border-default bg-background-surface px-100 py-50 font-mono text-caption text-text-secondary",
        className,
      )}
    >
      <span className="h-100 w-100 shrink-0 rounded-mark bg-action-primary" />
      <span className="truncate">{children}</span>
    </span>
  );
}

/** "autosweep / home.png" from a /public image path. */
export function frameName(project: string, src: string) {
  const file = src.split("/").pop()?.replace("-light", "") ?? src;
  return `${project.toLowerCase()} / ${file}`;
}
