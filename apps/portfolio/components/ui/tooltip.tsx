"use client";

import { forwardRef } from "react";
import type { ComponentPropsWithoutRef, ElementRef, ReactNode } from "react";
import * as TooltipPrimitive from "@radix-ui/react-tooltip";
import { motion as mtMotion } from "@mt/tokens/motion";
import { cn } from "@/lib/utils";

/** Opens after the tooltip delay token (hover intent) instead of Radix's 700 ms default. */
export function TooltipProvider({
  delayDuration = mtMotion.delay.tooltip,
  ...props
}: ComponentPropsWithoutRef<typeof TooltipPrimitive.Provider>) {
  return <TooltipPrimitive.Provider delayDuration={delayDuration} {...props} />;
}

const TooltipContent = forwardRef<
  ElementRef<typeof TooltipPrimitive.Content>,
  ComponentPropsWithoutRef<typeof TooltipPrimitive.Content>
>(({ className, sideOffset = 6, ...props }, ref) => (
  <TooltipPrimitive.Content
    ref={ref}
    sideOffset={sideOffset}
    className={cn(
      "z-50 max-w-tooltip rounded-control bg-background-inverse px-100 py-50 text-caption text-text-inverse shadow-overlay",
      className,
    )}
    {...props}
  />
));
TooltipContent.displayName = "TooltipContent";

/** Convenience wrapper: <Tooltip content="…"><button/></Tooltip>. Needs a TooltipProvider ancestor. */
export function Tooltip({ content, children }: { content: ReactNode; children: ReactNode }) {
  return (
    <TooltipPrimitive.Root>
      <TooltipPrimitive.Trigger asChild>{children}</TooltipPrimitive.Trigger>
      <TooltipPrimitive.Portal>
        <TooltipContent>{content}</TooltipContent>
      </TooltipPrimitive.Portal>
    </TooltipPrimitive.Root>
  );
}
