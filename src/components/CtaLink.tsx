"use client";

import type { ReactNode } from "react";
import { trackCtaClick, type CtaLocation } from "@/lib/analytics";
import { cn } from "./ui";

const variants = {
  primary:
    "bg-emerald-700 text-white shadow-[0_1px_2px_rgb(4_120_87/0.3)] hover:bg-[#03694c] hover:shadow-[0_0_0_4px_rgb(16_185_129/0.18),0_10px_28px_-6px_rgb(16_185_129/0.55)]",
  white:
    "bg-white text-ink-900 hover:shadow-[0_0_0_4px_rgb(255_255_255/0.2),0_10px_28px_-6px_rgb(0_0_0/0.35)]",
} as const;

const sizes = {
  sm: "h-10 px-4 text-sm",
  md: "h-12 px-6 text-[15px] sm:text-base",
  lg: "h-14 px-7 text-base",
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
        "inline-flex items-center justify-center gap-2 rounded-full font-semibold whitespace-nowrap transition-[background-color,box-shadow,transform] duration-200 active:scale-[0.98]",
        variants[variant],
        sizes[size],
        className,
      )}
    >
      {children}
    </a>
  );
}
