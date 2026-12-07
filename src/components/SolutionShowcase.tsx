"use client";

import {
  BellRing,
  CalendarCheck,
  ChartLine,
  Check,
  ListChecks,
  Mail,
  MessageSquareReply,
  Send,
  TriangleAlert,
  UserPlus,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { MockWindow, cn } from "./ui";

const d = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

/* ---------- Product mocks (illustrative UI, not real data) ---------- */

function WatchdogMock() {
  const rows = [
    { name: "Brand Search", spend: "$4,210", cpa: "$32", ok: true },
    { name: "Spring Promo", spend: "$6,980", cpa: "$118", ok: false },
    { name: "Retargeting", spend: "$2,140", cpa: "$27", ok: true },
    { name: "Lookalike 2%", spend: "$3,560", cpa: "$41", ok: true },
  ];
  return (
    <div className="p-4 sm:p-6">
      <div className="grid grid-cols-[1fr_auto_auto] gap-x-4 border-b border-line pb-2 text-[11px] font-semibold tracking-wide text-muted uppercase sm:gap-x-8">
        <span>Campaign</span>
        <span className="text-right">Spend</span>
        <span className="text-right">CPA</span>
      </div>
      <ul>
        {rows.map((r, i) => (
          <li
            key={r.name}
            className={cn(
              "mock-rise grid grid-cols-[1fr_auto_auto] items-center gap-x-4 border-b border-line py-2.5 text-[13px] sm:gap-x-8",
              !r.ok && "-mx-2 rounded-lg border-transparent bg-leak-100/60 px-2",
            )}
            style={d(i * 90)}
          >
            <span className="flex items-center gap-2 font-medium text-ink-700">
              <span className={cn("size-2 rounded-full", r.ok ? "bg-brand-500" : "bg-leak-500")} />
              {r.name}
            </span>
            <span className="text-right text-ink-700 tabular-nums">{r.spend}</span>
            <span className={cn("text-right font-semibold tabular-nums", r.ok ? "text-ink-700" : "text-leak-700")}>{r.cpa}</span>
          </li>
        ))}
      </ul>
      <div className="mock-pop mt-4 flex flex-col gap-3 rounded-xl border border-leak-500/30 bg-white p-3.5 shadow-soft sm:flex-row sm:items-center" style={d(520)}>
        <span className="inline-flex size-8 shrink-0 items-center justify-center rounded-lg bg-leak-100 text-leak-700">
          <TriangleAlert className="size-4" strokeWidth={2} />
        </span>
        <p className="flex-1 text-[13px] leading-snug text-ink-700">
          Campaign <span className="font-semibold">&lsquo;Spring Promo&rsquo;</span> CPA up 64%, pause recommended
        </p>
        <div className="flex gap-2">
          <span className="rounded-full bg-primary px-3.5 py-1.5 text-xs font-semibold text-on-primary">Pause</span>
          <span className="rounded-full border border-line px-3.5 py-1.5 text-xs font-semibold text-ink-700">Review</span>
        </div>
      </div>
    </div>
  );
}

function LeadRescueMock() {
  const events: Array<{ icon: LucideIcon; title: string; meta: string; done?: boolean }> = [
    { icon: UserPlus, title: "New lead from your Meta campaign", meta: "09:02 · Form submitted" },
    { icon: Send, title: "AI reply in 2 min", meta: "09:04 · Personal follow-up sent" },
    { icon: Mail, title: "Lead replied: “Thursday works”", meta: "09:31 · Email" },
    { icon: CalendarCheck, title: "Meeting booked", meta: "Thu 10:30 · Added to calendar", done: true },
  ];
  return (
    <ol className="relative p-4 sm:p-6">
      <span aria-hidden="true" className="absolute top-10 bottom-10 left-[35px] w-px bg-line sm:left-[43px]" />
      {events.map((e, i) => (
        <li key={e.title} className="mock-rise relative flex items-center gap-3.5 py-2.5" style={d(i * 260)}>
          <span
            className={cn(
              "relative z-10 inline-flex size-9 shrink-0 items-center justify-center rounded-full ring-4 ring-white",
              e.done ? "bg-primary text-on-primary" : "bg-brand-100 text-brand-700",
            )}
          >
            <e.icon className="size-4" strokeWidth={2} />
          </span>
          <div className={cn("min-w-0 flex-1 rounded-xl border px-3.5 py-2.5", e.done ? "border-brand-500/30 bg-brand-100/50" : "border-line bg-white")}>
            <p className="flex items-center gap-1.5 text-[13px] font-semibold text-ink-900">
              {e.title}
              {e.done && <Check className="size-3.5 text-brand-700" strokeWidth={3} />}
            </p>
            <p className="text-xs text-muted">{e.meta}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

function ReportingMock() {
  const kpis = [
    { label: "Leads", value: "412", delta: "+18%" },
    { label: "Cost per lead", value: "$38", delta: "-12%" },
    { label: "ROAS", value: "4.2x", delta: "+0.6" },
  ];
  return (
    <div className="p-4 sm:p-6">
      <div className="grid grid-cols-3 gap-2 sm:gap-3">
        {kpis.map((k, i) => (
          <div key={k.label} className="mock-rise rounded-xl border border-line bg-soft px-3 py-2.5" style={d(i * 90)}>
            <p className="truncate text-[10px] font-semibold tracking-wide text-muted uppercase sm:text-[11px]">{k.label}</p>
            <p className="mt-0.5 font-display text-lg font-bold text-ink-900 tabular-nums sm:text-xl">{k.value}</p>
            <p className="text-[11px] font-semibold text-brand-700 tabular-nums">{k.delta}</p>
          </div>
        ))}
      </div>
      <div className="mt-3 rounded-xl border border-line p-3">
        <svg viewBox="0 0 320 110" className="h-28 w-full sm:h-32" preserveAspectRatio="none">
          <defs>
            <linearGradient id="showcase-area" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" style={{ stopColor: "var(--brand-500)" }} stopOpacity="0.25" />
              <stop offset="1" style={{ stopColor: "var(--brand-500)" }} stopOpacity="0" />
            </linearGradient>
          </defs>
          {[28, 56, 84].map((y) => (
            <line key={y} x1="0" x2="320" y1={y} y2={y} style={{ stroke: "var(--border)" }} strokeDasharray="3 4" />
          ))}
          <path className="mock-rise" style={d(500)} d="M0 92 L40 84 L80 88 L120 66 L160 70 L200 48 L240 52 L280 30 L320 22 V110 H0Z" fill="url(#showcase-area)" />
          <path
            className="mock-draw"
            style={{ ...d(200), stroke: "var(--brand-600)" }}
            d="M0 92 L40 84 L80 88 L120 66 L160 70 L200 48 L240 52 L280 30 L320 22"
            fill="none"
            strokeWidth="2.5"
            strokeLinejoin="round"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
      </div>
      <div className="mock-pop mt-3 inline-flex items-center gap-2 rounded-full bg-brand-100 px-3 py-1.5 text-xs font-semibold text-brand-700" style={d(1300)}>
        <Check className="size-3.5" strokeWidth={3} />
        Weekly report sent to client
      </div>
    </div>
  );
}

function OpsMock() {
  const tasks = ["Update client spreadsheet", "Sync CRM contacts", "Pull ad platform data", "Send weekly summary"];
  return (
    <ul className="space-y-2.5 p-4 sm:p-6">
      {tasks.map((t, i) => (
        <li key={t} className="mock-rise flex items-center justify-between gap-3 rounded-xl border border-line bg-white px-3.5 py-3" style={d(i * 220)}>
          <span className="flex min-w-0 items-center gap-3">
            <span className="mock-pop inline-flex size-5 shrink-0 items-center justify-center rounded-md bg-primary text-on-primary" style={d(i * 220 + 260)}>
              <Check className="size-3.5" strokeWidth={3} />
            </span>
            <span className="truncate text-[13px] font-medium text-ink-700">{t}</span>
          </span>
          <span className="shrink-0 rounded-md bg-brand-100 px-2 py-0.5 text-[10px] font-bold text-brand-700">AI · done</span>
        </li>
      ))}
      <li className="mock-rise pt-1 text-center text-xs text-muted" style={d(1000)}>
        Your team: back on strategy.
      </li>
    </ul>
  );
}

const items: Array<{ icon: LucideIcon; title: string; text: string; mock: ReactNode }> = [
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

const DURATION_MS = 6500;

/**
 * Interactive "What we build" showcase: pick a system on the left, see it
 * working on the right. Auto-advances while on screen; pauses on hover/focus.
 */
export function SolutionShowcase() {
  const [active, setActive] = useState(0);
  const [inView, setInView] = useState(false);
  const [paused, setPaused] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = rootRef.current;
    if (!el || !("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const running = inView && !paused;
  const current = items[active];

  return (
    <div
      ref={rootRef}
      data-reveal="up"
      className="mt-14 grid gap-6 md:mt-16 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-10"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      <div>
        <h3 className="text-xs font-semibold tracking-[0.08em] text-muted uppercase">What we build</h3>
        <div role="tablist" aria-label="What we build" className="mt-4 grid grid-cols-2 gap-2 lg:grid-cols-1 lg:gap-2.5">
          {items.map((item, i) => {
            const selected = i === active;
            return (
              <button
                key={item.title}
                id={`build-tab-${i}`}
                role="tab"
                type="button"
                aria-selected={selected}
                aria-controls="build-panel"
                onClick={() => setActive(i)}
                onKeyDown={(e) => {
                  if (e.key === "ArrowDown" || e.key === "ArrowRight") {
                    e.preventDefault();
                    const next = (i + 1) % items.length;
                    setActive(next);
                    document.getElementById(`build-tab-${next}`)?.focus();
                  } else if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
                    e.preventDefault();
                    const prev = (i - 1 + items.length) % items.length;
                    setActive(prev);
                    document.getElementById(`build-tab-${prev}`)?.focus();
                  }
                }}
                tabIndex={selected ? 0 : -1}
                className={cn(
                  "group relative overflow-hidden rounded-2xl border p-3.5 text-left transition-[background-color,border-color,box-shadow] duration-300 lg:p-5",
                  selected
                    ? "border-line bg-white shadow-soft"
                    : "border-transparent hover:border-line hover:bg-white/60",
                )}
              >
                <span className="flex items-center gap-3">
                  <span
                    className={cn(
                      "inline-flex size-9 shrink-0 items-center justify-center rounded-xl transition-colors duration-300 lg:size-10",
                      selected ? "bg-primary text-on-primary" : "bg-brand-100 text-brand-700",
                    )}
                  >
                    <item.icon className="size-[18px] lg:size-5" strokeWidth={1.75} aria-hidden="true" />
                  </span>
                  <span className="font-display text-[15px] leading-tight font-bold text-ink-900 lg:text-lg">{item.title}</span>
                </span>
                <span
                  className={cn(
                    "hidden overflow-hidden text-[15px] leading-relaxed text-body transition-[grid-template-rows,opacity,margin] duration-500 lg:grid",
                    selected ? "mt-2.5 grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
                  )}
                >
                  <span className="min-h-0">{item.text}</span>
                </span>
                {selected && (
                  <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-0.5 bg-line">
                    <span
                      key={active}
                      className="tab-progress block h-full bg-brand-500"
                      style={{ "--dur": `${DURATION_MS}ms`, animationPlayState: running ? "running" : "paused" } as CSSProperties}
                      onAnimationEnd={() => setActive((a) => (a + 1) % items.length)}
                    />
                  </span>
                )}
              </button>
            );
          })}
        </div>
        {/* On small screens the description sits under the tabs */}
        <p className="mt-4 text-[15px] leading-relaxed lg:hidden">{current.text}</p>
      </div>

      <div id="build-panel" role="tabpanel" aria-labelledby={`build-tab-${active}`}>
        <MockWindow title={`Unwaste · ${current.title}`} className="lg:min-h-[420px]">
          <div key={active} aria-hidden="true" className="min-h-[300px] sm:min-h-[340px]">
            {current.mock}
          </div>
          <p className="border-t border-line px-4 py-2.5 text-[11px] text-muted sm:px-6">Example data for illustration.</p>
        </MockWindow>
      </div>
    </div>
  );
}
