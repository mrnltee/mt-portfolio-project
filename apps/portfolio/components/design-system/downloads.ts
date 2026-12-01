/** Save text as a file in the browser (no server involved). */
export function downloadText(fileName: string, text: string) {
  const url = URL.createObjectURL(new Blob([text], { type: "text/plain;charset=utf-8" }));
  const link = document.createElement("a");
  link.href = url;
  link.download = fileName;
  link.hidden = true;
  document.body.appendChild(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 0);
}

/**
 * Where a ui component's real source file is served. scripts/copy-ui-source.mjs copies
 * components/ui/*.tsx and lib/utils.ts into public/source/ before every dev and build.
 */
export const sourceHref = (module: string) => `/source/ui/${module}.tsx`;
export const UTILS_SOURCE_HREF = "/source/lib/utils.ts";
