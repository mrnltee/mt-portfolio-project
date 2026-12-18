import { forwardRef } from "react";
import type { ButtonHTMLAttributes, AnchorHTMLAttributes } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

/**
 * Consumes @mt/tokens semantic/component tokens (bg-action-primary, text-action-on-primary,
 * bg-background-surface, border-border-default, rounded-control, h-control-*) — theme- and
 * brand-aware via the --mt-* CSS variables.
 */
export const buttonVariants = cva(
  "focus-ring inline-flex items-center justify-center gap-100 rounded-control font-display font-semibold transition-colors duration-normal ease-standard disabled:pointer-events-none disabled:opacity-40",
  {
    variants: {
      variant: {
        primary: "bg-action-primary text-action-on-primary hover:bg-action-primary-hover",
        secondary: "border border-border-default bg-background-surface text-text-primary hover:bg-background-surface-subtle",
        tertiary: "bg-action-accent-subtle text-action-on-accent-subtle hover:bg-action-accent-subtle/70",
        danger: "bg-action-destructive text-action-on-destructive hover:bg-action-destructive-hover",
        ghost: "text-text-primary hover:bg-background-surface-subtle",
        link: "text-action-primary underline-offset-50 hover:underline p-0 h-auto",
        /** Secondary action on background-inverse (the contact band). */
        "on-dark": "border border-text-inverse/40 bg-transparent text-text-inverse hover:bg-text-inverse/10",
      },
      size: {
        sm: "h-control-sm px-175 text-body-sm",
        md: "h-control-md px-250 text-body",
        lg: "h-control-lg px-300 text-body-lg",
      },
    },
    defaultVariants: { variant: "primary", size: "md" },
  }
);

interface ButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, ...props }, ref) => (
    <button ref={ref} className={cn(buttonVariants({ variant, size }), className)} {...props} />
  )
);
Button.displayName = "Button";

interface ButtonLinkProps
  extends AnchorHTMLAttributes<HTMLAnchorElement>,
    VariantProps<typeof buttonVariants> {}

export const ButtonLink = forwardRef<HTMLAnchorElement, ButtonLinkProps>(
  ({ className, variant, size, ...props }, ref) => (
    <a ref={ref} className={cn(buttonVariants({ variant, size }), className)} {...props} />
  )
);
ButtonLink.displayName = "ButtonLink";
