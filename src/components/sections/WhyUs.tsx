import { Bot, Clock, Hammer, Plug, Wallet, Zap, BellRing } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";
import { IconTile, SectionHeader, cn } from "../ui";

const tools = ["Google Ads", "Meta", "HubSpot", "GoHighLevel", "Looker Studio"];

/* ---------- Bento visuals ---------- */

function BuildVisual() {
  const nodes: Array<{ icon: LucideIcon; label: string; tone: string }> = [
    { icon: Zap, label: "Trigger: CPA spike", tone: "bg-leak-100 text-leak-700" },
    { icon: Bot, label: "Agent: check campaign", tone: "bg-brand-100 text-brand-700" },
    { icon: BellRing, label: "Action: alert your team", tone: "bg-primary text-on-primary" },
  ];
  return (
    <div aria-hidden="true" className="relative mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-0">
      {nodes.map((n, i) => (
        <div key={n.label} className="flex items-center sm:flex-1">
          <div className="flex items-center gap-2.5 rounded-xl border border-line bg-white px-3 py-2.5 shadow-soft sm:w-full">
            <span className={cn("inline-flex size-7 shrink-0 items-center justify-center rounded-lg", n.tone)}>
              <n.icon className="size-3.5" strokeWidth={2} />
            </span>
            <span className="text-xs font-semibold whitespace-nowrap text-ink-700">{n.label}</span>
          </div>
          {i < nodes.length - 1 && (
            <svg viewBox="0 0 40 8" className="mx-1 hidden h-2 w-8 shrink-0 sm:block">
              <line x1="0" y1="4" x2="40" y2="4" style={{ stroke: "var(--brand-500)" }} strokeWidth="2" className="dash-flow" />
            </svg>
          )}
        </div>
      ))}
    </div>
  );
}

function StackVisual() {
  const row = [...tools, ...tools];
  return (
    <div aria-hidden="true" className="relative mt-6 space-y-2.5 overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_12%,black_88%,transparent)]">
      {[false, true].map((reverse) => (
        <div key={String(reverse)} className={cn("flex w-max gap-2.5", reverse ? "marquee-rev" : "marquee")}>
          {[...row, ...row].map((t, i) => (
            <span key={`${t}-${i}`} className="rounded-full border border-line bg-white px-3.5 py-1.5 text-xs font-semibold whitespace-nowrap text-body">
              {t}
            </span>
          ))}
        </div>
      ))}
    </div>
  );
}

function HoursVisual() {
  // 24h bar with US Eastern business hours (9–5) highlighted.
  return (
    <div aria-hidden="true" className="mt-6">
      <div className="relative h-10 overflow-hidden rounded-xl bg-soft ring-1 ring-line ring-inset">
        <div className="absolute inset-y-0 left-[37.5%] w-[33.3%] bg-gradient-to-r from-brand-500 to-accent-400" />
        {Array.from({ length: 23 }, (_, h) => (
          <span key={h} className="absolute inset-y-3 w-px bg-ink-900/10" style={{ left: `${((h + 1) / 24) * 100}%` }} />
        ))}
        <span className="absolute inset-y-0 left-[37.5%] flex w-[33.3%] items-center justify-center whitespace-nowrap text-[10px] font-bold text-white sm:text-[11px]">
          ET business hours
        </span>
      </div>
      <div className="mt-1.5 flex justify-between text-[10px] font-medium text-muted tabular-nums">
        <span>12a</span>
        <span>6a</span>
        <span>12p</span>
        <span>6p</span>
        <span>12a</span>
      </div>
    </div>
  );
}

function PricingVisual() {
  return (
    <div aria-hidden="true" className="mt-6 space-y-2.5">
      <div className="flex items-center justify-between gap-3 rounded-xl bg-brand-100/70 px-4 py-3 ring-1 ring-brand-500/20 ring-inset">
        <span className="text-[13px] font-semibold text-ink-900">Revenue Leak Audit</span>
        <span className="font-display text-lg font-bold text-brand-700">Free</span>
      </div>
      <div className="flex items-center justify-between gap-3 rounded-xl border border-dashed border-line px-4 py-3">
        <span className="text-[13px] font-medium text-muted">Build the fix</span>
        <span className="text-[13px] font-semibold text-ink-700">Only when you want it</span>
      </div>
    </div>
  );
}

const reasons: Array<{ icon: LucideIcon; title: string; text: string; visual: ReactNode; className: string }> = [
  {
    icon: Hammer,
    title: "We build, not just advise.",
    text: "Our engineers build custom AI agents and automations, not off-the-shelf templates.",
    visual: <BuildVisual />,
    className: "lg:col-span-3",
  },
  {
    icon: Plug,
    title: "Fits your stack.",
    text: "We work with the tools you already use: Google Ads, Meta, HubSpot, GoHighLevel, Looker Studio and more.",
    visual: <StackVisual />,
    className: "lg:col-span-2",
  },
  {
    icon: Clock,
    title: "Your hours, your time zone.",
    text: "Our team works full US Eastern business hours.",
    visual: <HoursVisual />,
    className: "lg:col-span-2",
  },
  {
    icon: Wallet,
    title: "Pay for results, not reports.",
    text: "The audit is free. You only invest when you want the fix built.",
    visual: <PricingVisual />,
    className: "lg:col-span-3",
  },
];

export function WhyUs() {
  return (
    <section aria-labelledby="why-heading" className="relative bg-white py-20 md:py-28">
      <div className="mx-auto w-full max-w-[1180px] px-5 sm:px-6">
        <SectionHeader eyebrow="Why us" title="Why agencies choose Unwaste" titleId="why-heading" />
        <ul data-stagger="" className="mt-12 grid gap-5 md:mt-16 md:grid-cols-2 lg:grid-cols-5 lg:gap-6">
          {reasons.map((r) => (
            <li
              key={r.title}
              className={cn(
                "group flex flex-col justify-between overflow-hidden rounded-[24px] border border-line bg-soft/60 p-6 transition-[border-color,box-shadow,background-color] duration-500 hover:border-brand-500/25 hover:bg-white hover:shadow-lift md:p-7",
                r.className,
              )}
            >
              <div>
                <IconTile icon={r.icon} className="transition-transform duration-500 group-hover:-rotate-6" />
                <h3 className="mt-5 text-[22px] font-bold">{r.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed md:text-base">{r.text}</p>
              </div>
              {r.visual}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
