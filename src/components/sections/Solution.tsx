import { ArrowRight, BellRing, ChartLine, Check, ListChecks, MessageSquareReply, TriangleAlert } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";
import { H2, IconTile, Reveal, Section } from "../ui";

function WatchdogMock() {
  return (
    <div className="rounded-xl border border-line bg-white p-3.5">
      <div className="flex items-start gap-2.5">
        <span className="mt-0.5 inline-flex size-6 shrink-0 items-center justify-center rounded-md bg-leak-100 text-leak-700">
          <TriangleAlert className="size-3.5" strokeWidth={2} />
        </span>
        <p className="text-[13px] leading-snug text-ink-700">
          Campaign <span className="font-semibold">&lsquo;Spring Promo&rsquo;</span> CPA up 64%, pause recommended
        </p>
      </div>
      <div className="mt-3 flex gap-2 pl-[34px]">
        <span className="rounded-full bg-emerald-700 px-3 py-1 text-xs font-semibold text-white">Pause</span>
        <span className="rounded-full border border-line px-3 py-1 text-xs font-semibold text-ink-700">Review</span>
      </div>
    </div>
  );
}

function FlowStep({ children, done }: { children: ReactNode; done?: boolean }) {
  return (
    <span
      className={
        done
          ? "inline-flex items-center gap-1 rounded-lg bg-emerald-100 px-2.5 py-1.5 text-xs font-semibold whitespace-nowrap text-emerald-700"
          : "inline-flex items-center rounded-lg border border-line bg-white px-2.5 py-1.5 text-xs font-medium whitespace-nowrap text-ink-700"
      }
    >
      {children}
      {done && <Check className="size-3.5" strokeWidth={2.5} />}
    </span>
  );
}

function LeadRescueMock() {
  const arrow = (
    <ArrowRight className="ml-3 size-3.5 shrink-0 rotate-90 text-muted @[25rem]:ml-0 @[25rem]:rotate-0" strokeWidth={2} />
  );
  return (
    // Container query: the flow goes horizontal only when its own card is wide enough.
    <div className="@container">
      <div className="flex flex-col items-start gap-1.5 rounded-xl border border-line bg-white p-3.5 @[25rem]:flex-row @[25rem]:items-center">
        <FlowStep>New lead</FlowStep>
        {arrow}
        <FlowStep>AI reply in 2 min</FlowStep>
        {arrow}
        <FlowStep done>Meeting booked</FlowStep>
      </div>
    </div>
  );
}

function ReportingMock() {
  const kpis = [
    { label: "Leads", value: "412" },
    { label: "CPL", value: "$38" },
    { label: "ROAS", value: "4.2x" },
  ];
  return (
    <div className="rounded-xl border border-line bg-white p-3.5">
      <div className="grid grid-cols-3 gap-2">
        {kpis.map((k) => (
          <div key={k.label} className="rounded-lg bg-soft px-2 py-1.5">
            <p className="text-[10px] font-medium tracking-wide text-muted uppercase">{k.label}</p>
            <p className="font-display text-sm font-bold text-ink-900 tabular-nums">{k.value}</p>
          </div>
        ))}
      </div>
      <svg viewBox="0 0 240 48" className="mt-2.5 h-12 w-full" preserveAspectRatio="none">
        <defs>
          <linearGradient id="report-area" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#10B981" stopOpacity="0.22" />
            <stop offset="1" stopColor="#10B981" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path d="M0 40 L30 36 L60 38 L90 28 L120 30 L150 20 L180 22 L210 12 L240 8 V48 H0Z" fill="url(#report-area)" />
        <path
          d="M0 40 L30 36 L60 38 L90 28 L120 30 L150 20 L180 22 L210 12 L240 8"
          fill="none"
          stroke="#059669"
          strokeWidth="2"
          strokeLinejoin="round"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
    </div>
  );
}

function OpsMock() {
  const tasks = ["Update client spreadsheet", "Sync CRM contacts", "Send weekly summary"];
  return (
    <ul className="space-y-2 rounded-xl border border-line bg-white p-3.5">
      {tasks.map((t) => (
        <li key={t} className="flex items-center justify-between gap-2">
          <span className="flex min-w-0 items-center gap-2">
            <span className="inline-flex size-4 shrink-0 items-center justify-center rounded bg-emerald-600 text-white">
              <Check className="size-3" strokeWidth={3} />
            </span>
            <span className="truncate text-[13px] text-ink-700">{t}</span>
          </span>
          <span className="shrink-0 rounded-md bg-emerald-100 px-1.5 py-0.5 text-[10px] font-bold text-emerald-700">AI</span>
        </li>
      ))}
    </ul>
  );
}

const builds: Array<{ icon: LucideIcon; title: string; text: string; mock: ReactNode }> = [
  {
    icon: BellRing,
    title: "Spend watchdog",
    text: "An AI agent that monitors campaigns and flags wasted or underperforming spend before it piles up.",
    mock: <WatchdogMock />,
  },
  {
    icon: MessageSquareReply,
    title: "Lead rescue",
    text: "Automated follow-up so no lead from your campaigns goes cold.",
    mock: <LeadRescueMock />,
  },
  {
    icon: ChartLine,
    title: "Automated reporting",
    text: "Client-ready reports and dashboards that build themselves.",
    mock: <ReportingMock />,
  },
  {
    icon: ListChecks,
    title: "Ops automation",
    text: "Repetitive tasks handed to AI so your team can focus on strategy.",
    mock: <OpsMock />,
  },
];

export function Solution() {
  return (
    <Section tone="soft" labelledBy="solution-heading">
      <Reveal className="mx-auto max-w-3xl text-center">
        <H2 id="solution-heading">We find the leaks. Then we plug them with AI.</H2>
        <p className="mt-4 md:text-lg">
          Unwaste for Marketing is built by NovaSphere, an AI engineering team that builds custom AI agents
          and automations. We don&rsquo;t just hand you a report. We build the systems that fix the leaks
          for good.
        </p>
      </Reveal>

      <h3 className="mt-12 text-center text-sm font-semibold tracking-[0.08em] text-muted uppercase md:mt-14">
        What we build
      </h3>
      <ul className="mt-5 grid gap-5 md:grid-cols-2 md:gap-6">
        {builds.map((b, i) => (
          <Reveal
            as="li"
            key={b.title}
            delay={(i % 2) * 80}
            className="flex flex-col rounded-[20px] border border-line bg-white p-6 shadow-soft md:p-7"
          >
            <div className="flex items-center gap-3.5">
              <IconTile icon={b.icon} />
              <h4 className="font-display text-xl font-bold tracking-[-0.02em] text-ink-900">{b.title}</h4>
            </div>
            <p className="mt-3 flex-1 text-[15px] leading-relaxed md:text-base">{b.text}</p>
            <div className="mt-5 rounded-2xl bg-soft p-3 sm:p-4" aria-hidden="true">
              {b.mock}
            </div>
          </Reveal>
        ))}
      </ul>
    </Section>
  );
}
