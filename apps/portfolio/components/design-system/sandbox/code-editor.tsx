"use client";

import { useRef } from "react";
import type { KeyboardEvent } from "react";
import { highlight } from "../code-block";

const INDENT = "  ";

/** Insert text at the caret through the browser's editing command, so Undo/Redo keep working. */
function insertText(el: HTMLTextAreaElement, text: string) {
  el.focus();
  if (!document.execCommand("insertText", false, text)) {
    el.setRangeText(text, el.selectionStart, el.selectionEnd, "end");
    el.dispatchEvent(new Event("input", { bubbles: true }));
  }
}

/**
 * A plain <textarea> laid over the same highlighter the Code tabs use. The textarea's own text is
 * transparent; the coloured copy underneath scrolls with it. Native editing, selection, undo,
 * mobile keyboards and screen readers keep working because the control is a real textarea.
 *
 * Tab indents. Press Esc, then Tab, to move focus out of the editor (described to screen readers).
 */
export function CodeEditor({
  value,
  onChange,
  label,
  describedBy,
}: {
  value: string;
  onChange: (value: string) => void;
  label: string;
  describedBy?: string;
}) {
  const layer = useRef<HTMLPreElement>(null);
  const gutter = useRef<HTMLDivElement>(null);
  const escaped = useRef(false);
  const lines = value.split("\n").length;

  const syncScroll = (el: HTMLTextAreaElement) => {
    if (layer.current) layer.current.style.transform = `translate(${-el.scrollLeft}px, ${-el.scrollTop}px)`;
    if (gutter.current) gutter.current.style.transform = `translateY(${-el.scrollTop}px)`;
  };

  const onKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    const el = e.currentTarget;
    if (e.key === "Escape") {
      escaped.current = true;
      return;
    }
    if (e.key === "Tab" && !escaped.current && !e.shiftKey) {
      e.preventDefault();
      insertText(el, INDENT);
      return;
    }
    if (e.key === "Enter" && !e.metaKey && !e.ctrlKey) {
      // Keep the current line's indentation, plus one level after an opening bracket or tag.
      const before = el.value.slice(0, el.selectionStart);
      const line = before.slice(before.lastIndexOf("\n") + 1);
      const indent = line.match(/^\s*/)?.[0] ?? "";
      const opens = /[({[]\s*$|<[A-Za-z][^/>]*>\s*$/.test(line);
      e.preventDefault();
      insertText(el, `\n${indent}${opens ? INDENT : ""}`);
    }
    escaped.current = false;
  };

  return (
    <div className="relative flex min-h-0 flex-1 overflow-hidden font-mono text-code">
      <div aria-hidden="true" className="w-600 shrink-0 select-none overflow-hidden border-r border-border-default bg-background-surface-subtle py-200 text-right text-text-tertiary">
        <div ref={gutter}>
          {Array.from({ length: lines }, (_, i) => (
            <div key={i} className="pr-150">
              {i + 1}
            </div>
          ))}
        </div>
      </div>
      <div className="relative min-w-0 flex-1 overflow-hidden">
        <pre ref={layer} aria-hidden="true" className="pointer-events-none absolute left-0 top-0 m-0 whitespace-pre p-200 text-text-primary">
          {highlight(value)}
          {"\n"}
        </pre>
        <textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onKeyDown={onKeyDown}
          onScroll={(e) => syncScroll(e.currentTarget)}
          aria-label={label}
          aria-describedby={describedBy}
          spellCheck={false}
          autoCapitalize="off"
          autoComplete="off"
          autoCorrect="off"
          wrap="off"
          className="focus-ring focus-ring-inset absolute inset-0 h-full w-full resize-none overflow-auto whitespace-pre bg-transparent p-200 text-transparent caret-text-primary selection:bg-action-accent-subtle selection:text-transparent"
        />
      </div>
    </div>
  );
}
