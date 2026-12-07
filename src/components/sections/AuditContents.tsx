import { FileText, ScanSearch } from "lucide-react";
import type { CSSProperties } from "react";
import { Reveal, SectionHeader } from "../ui";

const items = [
  "A review of your ad spend monitoring and where waste slips through",
  "A map of your lead flow and where leads are lost or delayed",
  "The manual tasks eating up your team’s hours",
  "An estimate of what each leak costs you",
  "A prioritized fix plan with quick wins first",
];

const leaks = [
  { name: "Underperforming campaigns left running", quickWin: true },
  { name: "Slow lead follow-up", quickWin: false },
  { name: "Manual client reporting", quickWin: false },
];

function Tick({ i }: { i: number }) {
  return (
    <span className="mt-0.5 inline-flex size-6 shrink-0 items-center justify-center rounded-full bg-brand-100">
      <svg viewBox="0 0 24 24" className="tick size-4" style={{ "--i": i } as CSSProperties} aria-hidden="true">
        <path d="m6 12.5 4 4 8-9" fill="none" style={{ stroke: "var(--brand-700)" }} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </span>
  );
}

function ReportPreview() {
  return (
    <div aria-hidden="true" className="relative mx-auto w-full max-w-[460px]">
      {/* Stacked paper behind for depth */}
      <div className="absolute inset-x-6 -bottom-3 h-full rounded-[24px] border border-line bg-white/70" />
      <div className="absolute inset-x-12 -bottom-6 h-full rounded-[24px] border border-line bg-white/40" />

      <div className="relative overflow-hidden rounded-[24px] border border-line bg-white p-5 shadow-window transition-transform duration-500 hover:-translate-y-1 sm:p-6">
        {/* Scanning beam */}
        <div className="scan-line pointer-events-none absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-transparent via-brand-400/20 to-transparent opacity-0">
          <div className="absolute inset-x-0 bottom-1/2 h-px bg-brand-500/60" />
        </div>

        <div className="flex items-center gap-3 border-b border-line pb-4">
          <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-xl bg-brand-100 text-brand-700">
            <FileText className="size-5" strokeWidth={1.5} />
          </span>
          <div className="min-w-0 flex-1">
            <p className="font-display text-[15px] font-bold text-ink-900">Revenue Leak Report: [Your Agency]</p>
            <p className="text-xs text-muted">3 leaks found</p>
          </div>
          <span className="hidden items-center gap-1.5 rounded-full bg-soft px-2.5 py-1 text-[11px] font-semibold text-muted sm:inline-flex">
            <ScanSearch className="size-3.5" strokeWidth={2} />
            Audit
          </span>
        </div>
        <ul data-stagger="" style={{ "--stagger-base": "600ms" } as CSSProperties} className="mt-4 space-y-3">
          {leaks.map((leak) => (
            <li key={leak.name} className="rounded-xl border border-line bg-soft p-3.5">
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="rounded-full bg-leak-100 px-2 py-0.5 text-[11px] font-semibold text-leak-800">Leak</span>
                {leak.quickWin && (
                  <span className="rounded-full bg-brand-100 px-2 py-0.5 text-[11px] font-semibold text-brand-700">Quick win</span>
                )}
              </div>
              <div className="mt-2 flex items-center justify-between gap-3">
                <p className="text-[13px] font-medium text-ink-700">{leak.name}</p>
                <p className="shrink-0 text-[13px] font-bold text-ink-900 tabular-nums">$X,XXX/mo</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export function AuditContents() {
  return (
    <section aria-labelledby="audit-contents-heading" className="relative overflow-hidden bg-soft py-20 md:py-28">
      <div className="mx-auto grid w-full max-w-[1180px] items-center gap-14 px-5 sm:px-6 lg:grid-cols-2 lg:gap-20">
        <div className="mx-auto w-full max-w-[560px] lg:max-w-none">
          <SectionHeader
            align="left"
            eyebrow="The audit"
            title="What you get in your free Revenue Leak Audit"
            titleId="audit-contents-heading"
          />
          <ul data-inview="" className="mt-8 space-y-4">
            {items.map((item, i) => (
              <li key={item} className="flex gap-3.5">
                <Tick i={i} />
                <span className="text-ink-700">{item}</span>
              </li>
            ))}
          </ul>
          <Reveal delay={400}>
            <p className="mt-7 inline-flex items-center gap-2 rounded-full border border-line bg-white px-3.5 py-1.5 text-sm text-muted">
              No sales pitch inside the report. Just the findings.
            </p>
          </Reveal>
        </div>
        <Reveal variant="scale" delay={150}>
          <div data-inview="" className="py-4">
            <ReportPreview />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
