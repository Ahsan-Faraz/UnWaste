"use client";

import { Minus, Plus } from "lucide-react";
import { useId, useState, type ReactNode } from "react";
import { siteConfig } from "@/config/site";
import { H2, Placeholder, Reveal, Section, cn } from "../ui";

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
    <Section labelledBy="faq-heading">
      <div className="mx-auto max-w-[760px]">
        <Reveal className="text-center">
          <H2 id="faq-heading">Questions, answered</H2>
        </Reveal>

        <div className="mt-10 divide-y divide-line border-y border-line md:mt-12">
          {faqs.map((item, i) => {
            const isOpen = open === i;
            const buttonId = `${baseId}-q${i}`;
            const panelId = `${baseId}-a${i}`;
            return (
              <div key={item.q}>
                <h3 className="font-sans text-base tracking-normal md:text-lg">
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="flex w-full items-center justify-between gap-4 rounded-lg py-5 text-left font-semibold text-ink-900 transition-colors hover:text-emerald-700"
                  >
                    {item.q}
                    <span className="inline-flex size-8 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
                      {isOpen ? (
                        <Minus className="size-4" strokeWidth={2} aria-hidden="true" />
                      ) : (
                        <Plus className="size-4" strokeWidth={2} aria-hidden="true" />
                      )}
                    </span>
                  </button>
                </h3>
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  inert={!isOpen}
                  className={cn(
                    "grid transition-[grid-template-rows,opacity] duration-300 ease-out motion-reduce:transition-none",
                    isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
                  )}
                >
                  <div className="overflow-hidden">
                    <p className="pr-12 pb-5 text-[15px] leading-relaxed md:text-base">{item.a}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </Section>
  );
}
