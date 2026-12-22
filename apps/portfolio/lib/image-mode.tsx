"use client";

import { createContext, useContext, type ReactNode } from "react";

/**
 * Per-image theme for case study screenshots that ship in light and dark.
 * - `system`: follow the site's light/dark theme toggle ("Match site")
 * - `light` / `dark`: pin that variant
 * Outside an `ImageModeProvider` (mode `null`), images follow the site theme as before.
 */
export type ImageMode = "system" | "light" | "dark";

/** What a screenshot shows before the visitor touches its toggle. */
export const DEFAULT_IMAGE_MODE: ImageMode = "system";

const ImageModeContext = createContext<ImageMode | null>(null);

export function ImageModeProvider({ mode, children }: { mode: ImageMode; children: ReactNode }) {
  return <ImageModeContext.Provider value={mode}>{children}</ImageModeContext.Provider>;
}

export function useImageMode(): ImageMode | null {
  return useContext(ImageModeContext);
}
