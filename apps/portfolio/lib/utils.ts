import { clsx, type ClassValue } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";
import { classGroups } from "@mt/tokens/tw-merge";

/**
 * tailwind-merge, taught the named keys the @mt/tokens preset adds (`text-body`, `border-control`,
 * `max-w-measure`, `w-side-nav`, `grid-cols-media-end`, …). The groups are generated with the preset, so
 * they can't drift. Without them twMerge misreads a name: it treats `text-body` as a text COLOUR and drops
 * the real colour (the Stage-2C bug on Button primary labels), and treats `border-control` as a border
 * colour and drops it beside `border-border-strong`.
 */
const twMerge = extendTailwindMerge({ extend: { classGroups } });

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
