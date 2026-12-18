"use client";

import { useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import { ChevronsLeftRight } from "lucide-react";
import { ThemedImage } from "@/components/ui/themed-image";
import { PHONE_BEZEL, PHONE_SCREEN, phoneFrame, type Device } from "@/components/sections/project-media";
import { cn } from "@/lib/utils";

type Shot = { src: string; srcDark?: string; label: string };

/** Arrow keys move the divider this far (percent); Page Up / Page Down move it further. */
const STEP = 5;
const BIG_STEP = 25;
/** How far (CSS px) a finger moves before it counts as a drag rather than a tap; its direction then decides drag or scroll. */
const TOUCH_SLOP = 8;
/** Keeps the whole handle on the screen at either end. */
const HANDLE_LEFT = (pos: number) => `clamp(calc(var(--mt-size-touch-target) / 2), ${pos}%, calc(100% - var(--mt-size-touch-target) / 2))`;

const clamp = (n: number) => Math.min(100, Math.max(0, n));

/**
 * The same screen before and after a redesign, in one phone frame, split by a divider the visitor moves:
 * before on the left, after on the right, starting in the middle.
 *
 * - Mouse or pen: press anywhere on the screen to move the divider there, then drag.
 * - Touch: drag sideways or tap. A vertical swipe scrolls the page (`touch-action: pan-y`) and leaves the divider alone.
 * - Keyboard: the handle is a slider. Arrows move 5%, Page Up / Page Down 25%, Home / End go to the ends.
 *
 * Both images keep their alt text at any position. There is no animation: the divider follows the
 * pointer or key directly, so there is nothing to turn off for reduced motion.
 */
export function ComparePhone({ before, after, device = "ios", className, sizes = "240px" }: { before: Shot; after: Shot; device?: Device; className?: string; sizes?: string }) {
  const [pos, setPos] = useState(50);
  const screenRef = useRef<HTMLDivElement>(null);
  const handleRef = useRef<HTMLDivElement>(null);
  /**
   * The pointer in use, where it went down, and whether it is moving the divider yet. A touch is not, until it
   * moves sideways (or ends as a tap): it may be the start of a vertical scroll.
   */
  const gesture = useRef<{ id: number; x: number; y: number; engaged: boolean } | null>(null);

  const moveTo = (clientX: number) => {
    const r = screenRef.current?.getBoundingClientRect();
    if (!r || r.width === 0) return;
    setPos(clamp(((clientX - r.left) / r.width) * 100));
  };
  const engage = (clientX: number) => {
    if (gesture.current) gesture.current.engaged = true;
    handleRef.current?.focus({ preventScroll: true });
    moveTo(clientX);
  };

  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    gesture.current = { id: e.pointerId, x: e.clientX, y: e.clientY, engaged: false };
    if (e.pointerType !== "touch") {
      e.currentTarget.setPointerCapture(e.pointerId);
      engage(e.clientX);
    }
  };
  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    const g = gesture.current;
    if (!g || g.id !== e.pointerId) return;
    if (g.engaged) return moveTo(e.clientX);
    const dx = Math.abs(e.clientX - g.x);
    const dy = Math.abs(e.clientY - g.y);
    if (dy > TOUCH_SLOP && dy >= dx) gesture.current = null; // a scroll: leave the divider alone
    else if (dx > TOUCH_SLOP) engage(e.clientX);
  };
  const onPointerUp = (e: PointerEvent<HTMLDivElement>) => {
    const g = gesture.current;
    if (!g || g.id !== e.pointerId) return;
    const tap = Math.abs(e.clientX - g.x) <= TOUCH_SLOP && Math.abs(e.clientY - g.y) <= TOUCH_SLOP;
    if (g.engaged) moveTo(e.clientX);
    else if (tap) engage(e.clientX);
    gesture.current = null;
  };
  const onPointerCancel = () => {
    gesture.current = null;
  };

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const next: Record<string, number> = {
      ArrowLeft: pos - STEP,
      ArrowDown: pos - STEP,
      ArrowRight: pos + STEP,
      ArrowUp: pos + STEP,
      PageDown: pos - BIG_STEP,
      PageUp: pos + BIG_STEP,
      Home: 0,
      End: 100,
    };
    if (!(e.key in next)) return;
    e.preventDefault();
    setPos(clamp(Math.round(next[e.key])));
  };

  const shown = Math.round(pos);

  return (
    <div className={cn(phoneFrame(device), className)}>
      <div className={PHONE_BEZEL}>
        <div
          ref={screenRef}
          className={cn(PHONE_SCREEN, "aspect-[390/844] cursor-ew-resize touch-pan-y select-none")}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={onPointerCancel}
        >
          <ThemedImage src={after.src} srcDark={after.srcDark} alt={after.label} sizes={sizes} className="pointer-events-none object-cover object-top" />
          <div data-compare-before="" className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
            <ThemedImage src={before.src} srcDark={before.srcDark} alt={before.label} sizes={sizes} className="pointer-events-none object-cover object-top" />
          </div>
          <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 w-25 -translate-x-1/2 bg-background-inverse" style={{ left: `${pos}%` }} />
          <div
            ref={handleRef}
            role="slider"
            tabIndex={0}
            aria-label="Compare before and after"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={shown}
            aria-valuetext={`${shown}% before, ${100 - shown}% after`}
            onKeyDown={onKeyDown}
            className="focus-ring absolute top-1/2 flex h-touch-target w-touch-target -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-pill bg-background-inverse text-text-inverse shadow-overlay"
            style={{ left: HANDLE_LEFT(pos) }}
          >
            <ChevronsLeftRight aria-hidden="true" className="size-icon-sm" />
          </div>
        </div>
      </div>
    </div>
  );
}
