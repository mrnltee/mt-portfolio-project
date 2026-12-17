import { ORIGINAL_PROMPT } from "@/lib/original-prompt";
import { CopyButton } from "./copy-button";

const HEADER_LINE = /^[A-Z][A-Z /]{2,}$/;

function renderLine(line: string, key: number) {
  if (line.trim().length === 0) return <span key={key} className="block h-200" aria-hidden="true" />;

  if (HEADER_LINE.test(line.trim())) {
    return (
      <span key={key} className="mt-150 block whitespace-pre-wrap font-semibold text-action-primary first:mt-0">
        {line}
      </span>
    );
  }

  const parts = line.split(/(`[^`]+`|\[REPLACE[^\]]*\])/g).filter((p) => p !== "");

  return (
    <span key={key} className="block whitespace-pre-wrap text-text-secondary">
      {parts.map((part, i) => {
        if (part.startsWith("`") && part.endsWith("`")) {
          return (
            <code key={i} className="rounded-inline bg-background-surface-subtle px-50 py-25 text-action-primary">
              {part.slice(1, -1)}
            </code>
          );
        }
        if (part.startsWith("[REPLACE")) {
          return (
            <span key={i} className="font-medium text-feedback-warning">
              {part}
            </span>
          );
        }
        return <span key={i}>{part}</span>;
      })}
    </span>
  );
}

/**
 * Static, read-only display — no API calls, no regeneration. The
 * highlighting below is a lightweight regex tokenizer (headers / `code` /
 * [REPLACE] markers), not a full syntax-highlighting library, to keep this
 * page's client JS footprint minimal.
 */
export function PromptPanel() {
  const lines = ORIGINAL_PROMPT.split("\n");

  return (
    <div className="overflow-hidden rounded-card border border-border-default bg-background-surface">
      <div className="flex items-center justify-between border-b border-border-default bg-background-surface-subtle px-200 py-150">
        <p className="font-mono text-caption text-text-secondary">original-prompt.txt</p>
        <CopyButton text={ORIGINAL_PROMPT} />
      </div>
      <pre className="max-h-code-block-tall overflow-auto p-250 font-mono text-body-sm leading-relaxed">
        <code className="block">{lines.map((line, i) => renderLine(line, i))}</code>
      </pre>
    </div>
  );
}
