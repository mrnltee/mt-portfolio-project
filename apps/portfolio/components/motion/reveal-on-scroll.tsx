"use client";

import { motion, useReducedMotion } from "framer-motion";
import { motion as mtMotion } from "@mt/tokens/motion";

interface RevealOnScrollProps {
  children: React.ReactNode;
  /** Position in a sequence: item n waits n × the stagger token. */
  order?: number;
  className?: string;
  as?: "div" | "li";
}

/** Scroll-triggered fade/rise, used sparingly (hero exempt, avoid stacking on every element). */
export function RevealOnScroll({ children, order = 0, className, as = "div" }: RevealOnScrollProps) {
  const reduceMotion = useReducedMotion();
  const delay = (order * mtMotion.delay.stagger) / 1000;
  const Component = motion[as];

  return (
    <Component
      initial={false}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: reduceMotion ? 0 : mtMotion.duration.slow / 1000, delay: reduceMotion ? 0 : delay, ease: mtMotion.easing.standard }}
      className={className}
    >
      {children}
    </Component>
  );
}
