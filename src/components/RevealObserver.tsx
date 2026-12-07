"use client";

import { useEffect } from "react";

const SELECTOR = "[data-reveal], [data-stagger], [data-words], [data-inview]";

/** One observer for every scroll-revealed element on the page. */
export function RevealObserver() {
  useEffect(() => {
    // Number stagger children so CSS can delay each one.
    document.querySelectorAll<HTMLElement>("[data-stagger]").forEach((parent) => {
      Array.from(parent.children).forEach((child, i) => (child as HTMLElement).style.setProperty("--i", String(i)));
    });

    const elements = document.querySelectorAll<HTMLElement>(SELECTOR);
    if (!("IntersectionObserver" in window)) {
      elements.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        }
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0.12 },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return null;
}
