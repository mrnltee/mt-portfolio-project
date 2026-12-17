"use client";

import Image from "next/image";
import { Maximize2 } from "lucide-react";
import { Dialog, DialogContent, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { cn } from "@/lib/utils";

/**
 * A Figma documentation page: a cropped thumbnail that opens the page at its own width in a dialog
 * that scrolls. `ZoomableImage` fits the whole image to the screen, which suits screenshots but
 * shrinks a tall page of text past reading size, so these pages get their own viewer.
 */
export function FigmaPageZoom({
  src,
  alt,
  title,
  width,
  height,
  className,
}: {
  src: string;
  alt: string;
  title: string;
  width: number;
  height: number;
  className?: string;
}) {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <button
          type="button"
          aria-label={`Open page: ${title}`}
          className={cn("focus-ring group relative block w-full cursor-zoom-in overflow-hidden text-left", className)}
        >
          <Image
            src={src}
            alt={alt}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover object-left-top transition-transform duration-normal ease-standard group-hover:scale-[1.02]"
          />
          <span
            aria-hidden="true"
            className="absolute bottom-150 right-150 inline-flex items-center gap-75 rounded-pill border border-border-default bg-background-surface/90 px-125 py-50 text-caption text-text-primary shadow-raised backdrop-blur-control"
          >
            <Maximize2 className="h-175 w-175" />
            Open page
          </span>
        </button>
      </DialogTrigger>
      {/* The page scrolls in its own area, so the title row and the close button stay in view. */}
      <DialogContent className="flex max-w-container-narrow flex-col overflow-hidden p-0 sm:p-0">
        <DialogTitle className="shrink-0 border-b border-border-default px-250 py-175 pr-700 text-body-sm font-medium text-text-primary">
          {title}
        </DialogTitle>
        {/* Shown at the page's own width (never upscaled), so the text stays readable; the dialog scrolls. */}
        <div className="min-h-0 flex-1 overflow-y-auto bg-background-surface-subtle p-200 sm:p-300">
          <Image src={src} alt={alt} width={width} height={height} sizes="(max-width: 1024px) 100vw, 1000px" className="mx-auto h-auto w-full" style={{ maxWidth: width }} />
        </div>
      </DialogContent>
    </Dialog>
  );
}
