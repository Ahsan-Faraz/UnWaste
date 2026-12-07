"use client";

import { useEffect, useState } from "react";
import { CtaLink } from "./CtaLink";
import { cn } from "./ui";

/** Mobile-only bottom bar: appears after the hero, hides once the form is on screen or passed. */
export function StickyMobileCta() {
  const [pastHero, setPastHero] = useState(false);
  const [formReached, setFormReached] = useState(false);

  useEffect(() => {
    const hero = document.getElementById("hero");
    const form = document.getElementById("audit-form");
    if (!hero || !form || !("IntersectionObserver" in window)) return;

    const heroObserver = new IntersectionObserver(([entry]) => setPastHero(!entry.isIntersecting), {
      rootMargin: "-64px 0px 0px 0px",
    });
    const formObserver = new IntersectionObserver(([entry]) => setFormReached(entry.isIntersecting || entry.boundingClientRect.top < 0), {
      threshold: 0,
    });
    heroObserver.observe(hero);
    formObserver.observe(form);
    return () => {
      heroObserver.disconnect();
      formObserver.disconnect();
    };
  }, []);

  const show = pastHero && !formReached;

  return (
    <div
      inert={!show}
      className={cn(
        "fixed inset-x-0 bottom-0 z-40 border-t border-line bg-white/90 px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur-md transition-transform duration-300 ease-out md:hidden",
        show ? "translate-y-0" : "translate-y-full",
      )}
    >
      <CtaLink location="sticky_mobile" className="w-full">
        Get My Free Revenue Leak Audit
      </CtaLink>
    </div>
  );
}
