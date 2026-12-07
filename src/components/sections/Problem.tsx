import { Clock, Inbox, TrendingDown } from "lucide-react";
import type { CSSProperties } from "react";
import { Reveal, SectionHeader, Words } from "../ui";

const leaks = [
  {
    icon: TrendingDown,
    title: "Wasted ad spend",
    text: "Budgets keep running on campaigns that stopped working weeks ago. Nobody catches it until the client does.",
    symptom: "-31% ROAS",
  },
  {
    icon: Inbox,
    title: "Missed leads",
    text: "Leads from your campaigns sit in forms, inboxes and CRMs, and get followed up slowly or not at all.",
    symptom: "No reply · 6 days",
  },
  {
    icon: Clock,
    title: "Manual work",
    text: "Your team spends hours every week pulling reports, copying data and updating spreadsheets instead of growing accounts.",
    symptom: "23h on reports this week",
  },
];

function Drips() {
  return (
    <span aria-hidden="true" className="pointer-events-none absolute top-full left-1/2 h-14 w-6 -translate-x-1/2">
      {[0, 1, 2].map((j) => (
        <span
          key={j}
          className="drip absolute top-1 left-1/2 -ml-[3px] block h-2 w-1.5 rounded-full bg-leak-500"
          style={{ "--j": j } as CSSProperties}
        />
      ))}
    </span>
  );
}

function PipeEnd({ label, faded }: { label: string; faded?: boolean }) {
  return (
    <span
      className={
        faded
          ? "rounded-full border border-dashed border-leak-500/50 bg-white px-3 py-1 text-xs font-semibold whitespace-nowrap text-leak-800"
          : "rounded-full bg-ink-900 px-3 py-1 text-xs font-semibold whitespace-nowrap text-white"
      }
    >
      {label}
    </span>
  );
}

export function Problem() {
  return (
    <section aria-labelledby="problem-heading" className="relative bg-white py-20 md:py-28">
      <div className="mx-auto w-full max-w-[1180px] px-5 sm:px-6">
        <SectionHeader
          eyebrow="The problem"
          title="Growth is hiding the leaks"
          titleId="problem-heading"
          intro="The more clients you take on, the more money slips through the cracks, and nobody has time to look."
        />

        {/* The revenue pipeline: each pain point is a leak along the pipe */}
        <div data-inview="" className="pipeline relative mt-14 md:mt-20">
          {/* Desktop: horizontal pipe */}
          <div aria-hidden="true" className="absolute inset-x-0 top-7 hidden items-center gap-3 lg:flex">
            <PipeEnd label="Revenue in" />
            <div className="relative h-3 flex-1 overflow-hidden rounded-full bg-line">
              <div className="pipe-fill absolute inset-0 origin-left rounded-full bg-[linear-gradient(90deg,var(--brand-600)_0%,var(--brand-500)_35%,var(--brand-300)_70%,var(--leak-300)_100%)] [clip-path:polygon(0_0,100%_30%,100%_70%,0_100%)]" />
            </div>
            <PipeEnd label="Margin left" faded />
          </div>

          {/* Mobile/tablet: vertical pipe */}
          <div aria-hidden="true" className="absolute top-0 bottom-0 left-7 flex w-0 flex-col items-center lg:hidden">
            <div className="relative w-3 flex-1 overflow-hidden rounded-full bg-line">
              <div className="pipe-fill absolute inset-0 origin-top rounded-full bg-[linear-gradient(180deg,var(--brand-600)_0%,var(--brand-500)_35%,var(--brand-300)_70%,var(--leak-300)_100%)]" />
            </div>
          </div>

          <ol className="relative grid gap-12 lg:grid-cols-3 lg:gap-10 lg:px-28">
            {leaks.map((leak, i) => (
              <li
                key={leak.title}
                className="grid grid-cols-[56px_1fr] gap-x-5 lg:flex lg:flex-col lg:items-center lg:text-center"
                style={{ "--i": i } as CSSProperties}
              >
                <div className="leak-node relative">
                  <span className="relative z-10 inline-flex size-14 items-center justify-center rounded-full bg-white text-leak-700 shadow-[0_0_0_6px_white,0_0_0_7px_color-mix(in_srgb,var(--leak-500)_35%,transparent),0_8px_20px_-6px_color-mix(in_srgb,var(--leak-500)_45%,transparent)]">
                    <leak.icon className="size-6" strokeWidth={1.75} aria-hidden="true" />
                  </span>
                  <Drips />
                </div>
                <div className="lg:mt-16">
                  <span className="inline-flex rounded-full bg-leak-100 px-2.5 py-1 text-[11px] font-semibold text-leak-800 tabular-nums">
                    {leak.symptom}
                  </span>
                  <h3 className="mt-3 text-[22px] font-bold">
                    <span className="mr-2 text-leak-700 tabular-nums">0{i + 1}</span>
                    {leak.title}
                  </h3>
                  <p className="mt-2 max-w-[320px] text-[15px] leading-relaxed md:text-base lg:mx-auto">{leak.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
        <p className="mt-10 text-center text-xs text-muted lg:mt-12">Example figures for illustration only.</p>

        <Reveal className="mx-auto mt-16 max-w-3xl text-center md:mt-24">
          <p
            data-words=""
            className="font-display text-[26px] leading-tight font-bold tracking-[-0.025em] text-ink-900 md:text-[36px]"
          >
            <Words text="Each one costs you margin. Together, they cost you" />{" "}
            <span className="word relative text-leak-700" style={{ "--w": 9 } as CSSProperties}>
              clients.
              <svg
                aria-hidden="true"
                viewBox="0 0 200 20"
                preserveAspectRatio="none"
                className="draw-line absolute -bottom-2 left-0 h-3 w-full"
              >
                <path d="M3 14C40 6 90 4 197 9" fill="none" style={{ stroke: "var(--leak-500)" }} strokeWidth="4" strokeLinecap="round" />
              </svg>
            </span>
          </p>
        </Reveal>
      </div>
    </section>
  );
}
