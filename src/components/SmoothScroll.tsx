"use client";

import Lenis from "lenis";
import { useEffect } from "react";

/**
 * Inertia smooth scrolling (Lenis, ~4 KB). Anchor links glide to their target,
 * stopping below the fixed header (CSS scroll-margin-top). Skipped for prefers-reduced-motion.
 *
 * Offscreen sections use `content-visibility: auto`, so their heights are estimates
 * until they render. Before the first anchor glide we switch that off (`cv-off`) and
 * refresh Lenis, so the target position and scroll limit are exact.
 */
export function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const lenis = new Lenis({ autoRaf: true, duration: 1.15 });

    const onClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const link = (event.target as Element | null)?.closest<HTMLAnchorElement>('a[href^="#"]');
      const id = link?.hash.slice(1);
      const target = id ? document.getElementById(decodeURIComponent(id)) : null;
      if (!target) return;
      event.preventDefault();
      document.documentElement.classList.add("cv-off");
      lenis.resize();
      lenis.scrollTo(target, { duration: 1.4 }); // header gap comes from CSS scroll-margin-top
    };
    document.addEventListener("click", onClick);

    // Dev only: lets browser tests jump instantly (window.__lenis.scrollTo(y, { immediate: true })).
    if (process.env.NODE_ENV !== "production") (window as Window & { __lenis?: Lenis }).__lenis = lenis;

    return () => {
      document.removeEventListener("click", onClick);
      lenis.destroy();
    };
  }, []);

  return null;
}
