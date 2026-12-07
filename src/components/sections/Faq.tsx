"use client";

import { ArrowRight, Plus } from "lucide-react";
import { useId, useState, type ReactNode } from "react";
import { siteConfig } from "@/config/site";
import { CtaLink } from "../CtaLink";
import { Placeholder, Reveal, SectionHeader, cn } from "../ui";

const faqs: Array<{ q: string; a: ReactNode }> = [
  {
    q: "Is the audit really free?",
    a: "Yes. No cost and no commitment. The report is yours to keep.",
  },
  {
    q: "What do you need from us?",
    a: "A short form and a 20–30 minute call about how your agency runs. We don’t need logins to start.",
  },
  {
    q: "How long does it take?",
    a: "You’ll get your report within 72 hours of the call.",
  },
  {
    q: "What does it cost to build the fixes?",
    a: (
      <>
        Every agency is different, so we scope each build to your situation after the audit.
        {siteConfig.faqPricingNote && (
          <>
            {" "}
            <Placeholder>{siteConfig.faqPricingNote}</Placeholder>
          </>
        )}
      </>
    ),
  },
  {
    q: "Which tools do you work with?",
    a: "Most major ad platforms, CRMs and reporting tools. If you use something unusual, ask us.",
  },
  {
    q: "Will this replace my team?",
    a: "No. It takes repetitive work off their plate so they can focus on clients and strategy.",
  },
];

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  const baseId = useId();

  return (
    <section aria-labelledby="faq-heading" className="relative bg-soft py-20 md:py-28">
      <div className="mx-auto grid w-full max-w-[1180px] gap-12 px-5 sm:px-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-20">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionHeader
            align="left"
            eyebrow="FAQ"
            title="Questions, answered"
            titleId="faq-heading"
            intro="Everything agency owners ask before booking their audit. Anything else, just ask on the call."
          />
          <Reveal delay={300} className="mt-8 hidden lg:block">
            <CtaLink location="faq" className="group">
              Get My Free Audit
              <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" strokeWidth={2} aria-hidden="true" />
            </CtaLink>
          </Reveal>
        </div>

        <div data-stagger="" className="space-y-3">
          {faqs.map((item, i) => {
            const isOpen = open === i;
            const buttonId = `${baseId}-q${i}`;
            const panelId = `${baseId}-a${i}`;
            return (
              <div
                key={item.q}
                className={cn(
                  "rounded-2xl border transition-[background-color,border-color,box-shadow] duration-300",
                  isOpen ? "border-line bg-white shadow-soft" : "border-transparent bg-white/60 hover:bg-white",
                )}
              >
                <h3 className="font-sans text-base tracking-normal md:text-[17px]">
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="flex w-full items-center justify-between gap-4 rounded-2xl px-5 py-5 text-left font-semibold text-ink-900 md:px-6"
                  >
                    {item.q}
                    <span
                      className={cn(
                        "inline-flex size-8 shrink-0 items-center justify-center rounded-full transition-[transform,background-color,color] duration-300",
                        isOpen ? "rotate-45 bg-emerald-700 text-white" : "bg-emerald-100 text-emerald-700",
                      )}
                    >
                      <Plus className="size-4" strokeWidth={2} aria-hidden="true" />
                    </span>
                  </button>
                </h3>
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  inert={!isOpen}
                  className={cn(
                    "grid transition-[grid-template-rows,opacity] duration-400 ease-[var(--ease-out)] motion-reduce:transition-none",
                    isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
                  )}
                >
                  <div className="overflow-hidden">
                    <p className="px-5 pr-14 pb-5 text-[15px] leading-relaxed md:px-6 md:text-base">{item.a}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
