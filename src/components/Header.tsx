"use client";

import { ArrowRight } from "lucide-react";
import { useEffect, useState } from "react";
import { CtaLink } from "./CtaLink";
import { Logo } from "./Logo";
import { cn } from "./ui";

/** Full-width over the hero; condenses into a floating glass pill once you scroll. */
export function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50 flex justify-center px-3 pt-3 sm:px-4">
      <div
        className={cn(
          "pointer-events-auto flex h-14 w-full items-center justify-between rounded-full pr-2 pl-4 transition-[max-width,background-color,box-shadow,border-color] duration-500 ease-[var(--ease-out)] sm:pl-5",
          scrolled
            ? "max-w-[880px] border border-white/60 bg-white/75 shadow-[0_8px_32px_-8px_color-mix(in_srgb,var(--ink-900)_18%,transparent)] backdrop-blur-xl"
            : "max-w-[1180px] border border-transparent bg-transparent",
        )}
      >
        <a href="#top" aria-label="Unwaste for Marketing, back to top" className="rounded-md">
          <Logo tone={scrolled ? "dark" : "light"} />
        </a>
        <CtaLink
          location="header"
          size="sm"
          className={cn("group h-10 pr-3.5 pl-4 sm:pr-4 sm:pl-5", !scrolled && "ring-1 ring-white/35")}
        >
          Get My Free Audit
          <ArrowRight
            className="hidden size-4 transition-transform duration-300 group-hover:translate-x-0.5 sm:block"
            strokeWidth={2}
            aria-hidden="true"
          />
        </CtaLink>
      </div>
    </header>
  );
}
