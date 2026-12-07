import { Clock, Inbox, TrendingDown } from "lucide-react";
import type { ReactNode } from "react";
import { H2, IconTile, Reveal, Section } from "../ui";

function LeakTag({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex shrink-0 items-center rounded-full bg-leak-100 px-2 py-0.5 text-[11px] font-semibold whitespace-nowrap text-leak-800">
      {children}
    </span>
  );
}

function SpendVisual() {
  return (
    <div className="rounded-xl border border-line bg-soft p-3.5">
      <p className="text-xs text-muted">Campaign spend this month</p>
      <div className="mt-1 flex items-center justify-between gap-2">
        <span className="font-display text-xl font-bold text-ink-900 tabular-nums">$18,240</span>
        <LeakTag>-31% ROAS</LeakTag>
      </div>
    </div>
  );
}

const leads = [
  { name: "J. Carter", tag: "No reply · 3 days" },
  { name: "M. Lopez", tag: "No reply · 6 days" },
  { name: "S. Patel", tag: "No reply · 3 days" },
];

function LeadsVisual() {
  return (
    <ul className="divide-y divide-line rounded-xl border border-line bg-soft px-3.5">
      {leads.map((lead) => (
        <li key={lead.name} className="flex items-center justify-between gap-2 py-2">
          <span className="flex min-w-0 items-center gap-2">
            <span aria-hidden="true" className="size-5 shrink-0 rounded-full bg-line" />
            <span className="truncate text-xs font-medium text-ink-700">{lead.name}</span>
          </span>
          <LeakTag>{lead.tag}</LeakTag>
        </li>
      ))}
    </ul>
  );
}

function HoursVisual() {
  return (
    <div className="rounded-xl border border-line bg-soft p-3.5">
      <div className="flex items-baseline justify-between gap-2">
        <p className="text-xs text-muted">Hours on reporting this week</p>
        <span className="font-display text-xl font-bold text-ink-900 tabular-nums">23h</span>
      </div>
      <div className="mt-2.5 h-2 overflow-hidden rounded-full bg-line">
        <div className="h-full w-[72%] rounded-full bg-leak-500" />
      </div>
    </div>
  );
}

const problems = [
  {
    icon: TrendingDown,
    title: "Wasted ad spend",
    text: "Budgets keep running on campaigns that stopped working weeks ago. Nobody catches it until the client does.",
    visual: <SpendVisual />,
  },
  {
    icon: Inbox,
    title: "Missed leads",
    text: "Leads from your campaigns sit in forms, inboxes and CRMs, and get followed up slowly or not at all.",
    visual: <LeadsVisual />,
  },
  {
    icon: Clock,
    title: "Manual work",
    text: "Your team spends hours every week pulling reports, copying data and updating spreadsheets instead of growing accounts.",
    visual: <HoursVisual />,
  },
];

export function Problem() {
  return (
    <Section labelledBy="problem-heading" className="!pt-10 md:!pt-16">
      <Reveal className="mx-auto max-w-2xl text-center">
        <H2 id="problem-heading">Growth is hiding the leaks</H2>
        <p className="mt-4 text-body md:text-lg">
          The more clients you take on, the more money slips through the cracks, and nobody has time to
          look.
        </p>
      </Reveal>

      <ul className="mx-auto mt-10 grid max-w-[560px] gap-5 md:mt-14 md:gap-6 lg:max-w-none lg:grid-cols-3">
        {problems.map((p, i) => (
          <Reveal
            as="li"
            key={p.title}
            delay={i * 80}
            className="flex flex-col rounded-[20px] border border-line bg-white p-6 shadow-soft"
          >
            <IconTile icon={p.icon} tone="leak" />
            <h3 className="mt-5 text-xl font-bold">{p.title}</h3>
            <p className="mt-2 flex-1 text-[15px] leading-relaxed md:text-base">{p.text}</p>
            <div className="mt-6" aria-hidden="true">
              {p.visual}
            </div>
          </Reveal>
        ))}
      </ul>
      <p className="mt-3 text-center text-xs text-muted">Example figures for illustration only.</p>

      <Reveal>
        <p className="mx-auto mt-12 max-w-2xl text-center font-display text-[22px] leading-snug font-bold tracking-[-0.02em] text-ink-900 md:mt-16 md:text-[28px]">
          Each one costs you margin. Together, they cost you <span className="text-leak-700">clients</span>.
        </p>
      </Reveal>
    </Section>
  );
}
