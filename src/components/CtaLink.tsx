"use client";

import type { ReactNode } from "react";
import { trackCtaClick, type CtaLocation } from "@/lib/analytics";
import { cn } from "./ui";

const variants = {
  primary:
    "bg-primary text-on-primary shadow-[inset_0_1px_0_rgb(255_255_255/0.18),0_1px_2px_color-mix(in_srgb,var(--primary)_30%,transparent)] hover:bg-primary-hover hover:shadow-[inset_0_1px_0_rgb(255_255_255/0.18),0_0_0_4px_color-mix(in_srgb,var(--primary)_18%,transparent),0_12px_28px_-8px_color-mix(in_srgb,var(--primary)_60%,transparent)]",
  white:
    "bg-white text-ink-900 shadow-[0_1px_2px_rgb(0_0_0/0.08)] hover:shadow-[0_0_0_4px_rgb(255_255_255/0.18),0_12px_32px_-8px_rgb(0_0_0/0.4)]",
} as const;

const sizes = {
  sm: "h-10 px-4 text-sm",
  md: "h-12 px-6 text-[15px] sm:text-base",
  lg: "h-[52px] px-7 text-[15px] sm:h-14 sm:text-base",
} as const;

export function CtaLink({
  location,
  children,
  variant = "primary",
  size = "md",
  className,
}: {
  location: CtaLocation;
  children: ReactNode;
  variant?: keyof typeof variants;
  size?: keyof typeof sizes;
  className?: string;
}) {
  return (
    <a
      href="#audit-form"
      onClick={() => trackCtaClick(location)}
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-full font-semibold whitespace-nowrap transition-[background-color,box-shadow,transform] duration-300 hover:-translate-y-px active:translate-y-0 active:scale-[0.98]",
        variants[variant],
        sizes[size],
        className,
      )}
    >
      {children}
    </a>
  );
}
