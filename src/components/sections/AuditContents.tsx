import { CircleCheck, FileText } from "lucide-react";
import { H2, Reveal, Section } from "../ui";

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

function ReportPreview() {
  return (
    <div aria-hidden="true" className="mx-auto w-full max-w-[440px] -rotate-1 rounded-[24px] border md:-rotate-2 border-line bg-white p-5 shadow-lift sm:p-6">
      <div className="flex items-center gap-3 border-b border-line pb-4">
        <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700">
          <FileText className="size-5" strokeWidth={1.5} />
        </span>
        <div className="min-w-0">
          <p className="font-display text-[15px] font-bold text-ink-900">Revenue Leak Report: [Your Agency]</p>
          <p className="text-xs text-muted">3 leaks found</p>
        </div>
      </div>
      <ul className="mt-4 space-y-3">
        {leaks.map((leak) => (
          <li key={leak.name} className="rounded-xl border border-line bg-soft p-3.5">
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="rounded-full bg-leak-100 px-2 py-0.5 text-[11px] font-semibold text-leak-800">Leak</span>
              {leak.quickWin && (
                <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-[11px] font-semibold text-emerald-700">
                  Quick win
                </span>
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
  );
}

export function AuditContents() {
  return (
    <Section tone="soft" labelledBy="audit-contents-heading">
      <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <Reveal className="mx-auto w-full max-w-[560px] lg:max-w-none">
          <H2 id="audit-contents-heading">What you get in your free Revenue Leak Audit</H2>
          <ul className="mt-8 space-y-4">
            {items.map((item) => (
              <li key={item} className="flex gap-3">
                <CircleCheck className="mt-0.5 size-6 shrink-0 text-emerald-600" strokeWidth={1.75} aria-hidden="true" />
                <span className="text-ink-700">{item}</span>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-sm text-muted">No sales pitch inside the report. Just the findings.</p>
        </Reveal>
        <Reveal delay={120} className="py-2">
          <ReportPreview />
        </Reveal>
      </div>
    </Section>
  );
}
