"use client";

import { FileSearch, FileText, Wrench } from "lucide-react";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { cn } from "./ui";

const steps = [
  {
    icon: FileSearch,
    when: "Start here",
    title: "Free Revenue Leak Audit",
    text: "Tell us about your agency. We review your processes, reporting and lead flow, and spot where money and time are being lost.",
  },
  {
    icon: FileText,
    when: "Within 72 hours",
    title: "Your leak report in 72 hours",
    text: "You get a clear report showing each leak, roughly what it costs you, and how to fix it. It’s yours to keep whether or not you work with us.",
  },
  {
    icon: Wrench,
    when: "When you’re ready",
    title: "We build the fix",
    text: "If you want our help, we design and build the AI systems that plug the leaks, tailored to your tools and workflow.",
  },
];

/**
 * Scroll-linked steps: a progress line fills as the section passes through
 * the viewport, and each step lights up when the line reaches it.
 */
export function StepsTrack() {
  const ref = useRef<HTMLOListElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frame = 0;
    const update = () => {
      frame = 0;
      if (reduced) return setProgress(1);
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      // 0 when the track's top reaches 80% of the viewport, 1 when its bottom reaches 55%.
      const start = vh * 0.8;
      const end = vh * 0.55;
      const p = (start - rect.top) / (rect.height + start - end);
      setProgress(Math.min(1, Math.max(0, p)));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    frame = requestAnimationFrame(update);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <ol
      ref={ref}
      className="relative mx-auto mt-14 grid max-w-[1080px] gap-12 md:mt-20 lg:grid-cols-3 lg:gap-10"
      style={{ "--p": progress } as CSSProperties}
    >
      {/* Track: vertical on mobile, horizontal on desktop */}
      <span aria-hidden="true" className="absolute top-2 bottom-2 left-[27px] w-0.5 rounded-full bg-line lg:top-[27px] lg:right-[16.66%] lg:bottom-auto lg:left-[16.66%] lg:h-0.5 lg:w-auto">
        <span className="absolute inset-0 origin-top scale-y-[var(--p)] rounded-full bg-gradient-to-b from-brand-500 to-accent-400 lg:origin-left lg:scale-x-[var(--p)] lg:scale-y-100 lg:bg-gradient-to-r" />
      </span>

      {steps.map((step, i) => {
        const lit = progress >= (i === 0 ? 0.02 : i / (steps.length - 1) - 0.04);
        return (
          <li key={step.title} className="relative grid grid-cols-[56px_1fr] gap-x-5 lg:flex lg:flex-col lg:items-center lg:text-center">
            <span
              className={cn(
                "relative z-10 inline-flex size-14 items-center justify-center rounded-2xl ring-8 ring-white transition-[background-color,color,box-shadow,transform] duration-500",
                lit
                  ? "scale-100 bg-primary text-on-primary shadow-[0_10px_24px_-8px_color-mix(in_srgb,var(--brand-600)_60%,transparent)]"
                  : "scale-90 bg-soft text-muted",
              )}
            >
              <step.icon className="size-6" strokeWidth={1.75} aria-hidden="true" />
            </span>
            <div className="lg:mt-7">
              <div className="flex items-baseline gap-3 lg:flex-col lg:items-center lg:gap-1">
                <span
                  aria-hidden="true"
                  className={cn(
                    "font-display text-[56px] leading-none font-bold tracking-[-0.04em] transition-colors duration-700 lg:text-[88px]",
                    lit ? "text-brand-600" : "text-transparent",
                  )}
                  style={{ WebkitTextStroke: lit ? "0px transparent" : "1.5px var(--border)" }}
                >
                  0{i + 1}
                </span>
                <span
                  className={cn(
                    "rounded-full px-2.5 py-1 text-[11px] font-semibold tracking-wide whitespace-nowrap uppercase transition-colors duration-500",
                    lit ? "bg-brand-100 text-brand-700" : "bg-soft text-muted",
                  )}
                >
                  {step.when}
                </span>
              </div>
              <h3 className="mt-4 text-[22px] font-bold">{step.title}</h3>
              <p className="mt-2 max-w-[340px] text-[15px] leading-relaxed md:text-base lg:mx-auto">{step.text}</p>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
