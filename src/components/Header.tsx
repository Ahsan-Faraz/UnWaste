"use client";

import { useEffect, useState } from "react";
import { CtaLink } from "./CtaLink";
import { Logo } from "./Logo";
import { cn } from "./ui";

export function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 h-[var(--header-h)] transition-[background-color,border-color,box-shadow] duration-300",
        scrolled
          ? "border-b border-line bg-white/85 shadow-[0_1px_12px_rgb(16_24_40/0.05)] backdrop-blur-md"
          : "border-b border-transparent bg-transparent",
      )}
    >
      <div className="mx-auto flex h-full w-full max-w-[1180px] items-center justify-between px-5 sm:px-6">
        <a href="#top" aria-label="Unwaste for Marketing, back to top" className="rounded-md">
          <Logo tone={scrolled ? "dark" : "light"} />
        </a>
        <CtaLink location="header" size="sm" className="sm:h-11 sm:px-5">
          Get My Free Audit
        </CtaLink>
      </div>
    </header>
  );
}
