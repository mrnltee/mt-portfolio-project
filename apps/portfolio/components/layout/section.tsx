import type { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";
import { Container } from "./container";

interface SectionProps extends HTMLAttributes<HTMLElement> {
  containerClassName?: string;
}

export function Section({ className, containerClassName, children, ...props }: SectionProps) {
  return (
    <section className={cn("py-800 sm:py-1200", className)} {...props}>
      <Container className={containerClassName}>{children}</Container>
    </section>
  );
}
