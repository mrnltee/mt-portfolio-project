"use client";

import { useRef, useState } from "react";
import type { ReactNode } from "react";
import { Check, Copy } from "lucide-react";
import { motion as mtMotion } from "@mt/tokens/motion";
import { cn } from "@/lib/utils";

/**
 * Lightweight TSX highlighter for the short usage snippets on /design-system. A single regex
 * tokenizer (comments, strings, keywords, JSX tags, attribute names), not a full parser, so the
 * page ships no syntax-highlighting library. Colours are semantic tokens, so they follow the
 * theme and the site accent.
 */
// One capture group per kind, in the order of KINDS.
const TOKEN =
  /(\/\/[^\n]*|\{\/\*[\s\S]*?\*\/\})|("[^"\n]*"|'[^'\n]*'|`[^`]*`)|(\b(?:import|from|export|const|let|function|return|useState)\b)|(<\/?[A-Za-z][\w.]*|\/?>)|(\b[a-zA-Z-]+(?==))|([{}()[\]])/g;
const KINDS = ["comment", "string", "keyword", "tag", "attr", "brace"] as const;

const TONE: Record<string, string> = {
  comment: "italic text-text-secondary",
  string: "text-feedback-success",
  keyword: "font-semibold text-action-primary",
  tag: "text-action-primary",
  attr: "text-feedback-info",
  brace: "text-text-secondary",
};

export function highlight(code: string) {
  const out: ReactNode[] = [];
  let last = 0;
  for (const match of code.matchAll(TOKEN)) {
    const index = match.index ?? 0;
    if (index > last) out.push(code.slice(last, index));
    const kind = KINDS[match.slice(1).findIndex((group) => group !== undefined)] ?? "brace";
    out.push(
      <span key={index} className={TONE[kind]}>
        {match[0]}
      </span>,
    );
    last = index + match[0].length;
  }
  if (last < code.length) out.push(code.slice(last));
  return out;
}

export function CopyCodeButton({ text, label = "Copy code", className }: { text: string; label?: string; className?: string }) {
  const [state, setState] = useState<"idle" | "copied" | "error">("idle");
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  const copy = async () => {
    clearTimeout(timer.current);
    try {
      await navigator.clipboard.writeText(text);
      setState("copied");
    } catch {
      setState("error");
    }
    timer.current = setTimeout(() => setState("idle"), mtMotion.dwell.confirmation);
  };

  return (
    <button
      type="button"
      onClick={copy}
      className={cn(
        "focus-ring inline-flex h-control-sm items-center gap-75 rounded-control border border-border-default bg-background-surface px-150 text-body-sm font-medium text-text-primary transition-colors duration-fast hover:bg-background-surface-subtle",
        className,
      )}
    >
      {state === "copied" ? <Check className="size-icon-sm text-feedback-success" aria-hidden="true" /> : <Copy className="size-icon-sm" aria-hidden="true" />}
      <span>{state === "copied" ? "Copied" : state === "error" ? "Copy failed" : "Copy"}</span>
      <span className="sr-only" role="status" aria-live="polite">
        {state === "copied" ? `${label}: copied to clipboard` : state === "error" ? "Clipboard unavailable. Select the code and copy it manually." : ""}
      </span>
    </button>
  );
}

export function CodeBlock({ code, label }: { code: string; label: string }) {
  return (
    <div className="relative">
      <CopyCodeButton text={code} label={label} className="absolute right-150 top-150" />
      <pre
        tabIndex={0}
        aria-label={`${label} code`}
        className="focus-ring max-h-code-block overflow-auto p-250 pr-1400 font-mono text-code text-text-primary"
      >
        <code>{highlight(code)}</code>
      </pre>
    </div>
  );
}
