"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ComponentType } from "react";
import { cn } from "@/lib/utils";

export interface SideNavItem {
  label: string;
  href: string;
  icon?: ComponentType<{ className?: string }>;
}

/** Vertical sidebar navigation. Marks the item matching the current route active. */
export function SideNav({ items, className }: { items: SideNavItem[]; className?: string }) {
  const pathname = usePathname();
  return (
    <nav aria-label="Sidebar" className={cn("flex w-side-nav flex-col gap-50", className)}>
      {items.map((item) => {
        const active = pathname === item.href;
        return (
          <Link
            key={item.href}
            href={item.href}
            aria-current={active ? "page" : undefined}
            className={cn(
              "focus-ring flex items-center gap-125 rounded-field px-150 py-100 text-body-sm font-medium transition-colors",
              active
                ? "bg-action-accent-subtle text-action-on-accent-subtle"
                : "text-text-secondary hover:bg-background-surface-subtle hover:text-text-primary",
            )}
          >
            {item.icon && <item.icon className="size-icon-sm" />}
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}
