import { ArrowUpRight, Quote, UserRound } from "lucide-react";
import type { ReactNode } from "react";
import { siteConfig } from "@/config/site";
import { Placeholder, Reveal, SectionHeader } from "../ui";

/*
 * Case studies: replace each [bracketed] value with real details.
 * Do not publish invented metrics, client names or quotes.
 */
const caseStudies = [
  {
    title: "ARM dashboard",
    client: "[Agency type / short description]",
    problem: "[e.g. performance data scattered across platforms, reporting done by hand]",
    built: "[e.g. a centralized dashboard pulling ad, call and booking data per client]",
    result: "[Real metric, e.g. X hours saved per week]",
  },
  {
    title: "Trendid",
    client: "[Short description]",
    problem: "[ ]",
    built: "[ ]",
    result: "[Real metric]",
  },
];

const stats = [
  { value: "[20+]", label: "engineers" },
  { value: "[50+]", label: "clients served" },
  { value: "[US, Canada, Europe, GCC]", label: "markets served" },
  { value: "US Eastern", label: "working hours" },
];

function Row({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="grid gap-1.5 border-t border-white/10 py-4 sm:grid-cols-[130px_1fr] sm:gap-4">
      <dt className="text-[11px] font-semibold tracking-[0.08em] text-white/50 uppercase sm:pt-0.5">{label}</dt>
      <dd className="text-[15px] text-white/80">{children}</dd>
    </div>
  );
}

export function Proof() {
  return (
    <section aria-labelledby="proof-heading" className="relative isolate overflow-hidden bg-night py-20 md:py-28">
      {/* Ambient light (plus theme light in the NovaSphere theme) */}
      <div
        aria-hidden="true"
        className="absolute -right-40 -bottom-40 -z-10 size-[700px] bg-[radial-gradient(closest-side,var(--sky-glow),transparent)]"
      />
      <div
        aria-hidden="true"
        className="absolute -top-40 left-1/2 -z-10 h-[520px] w-[1100px] -translate-x-1/2 bg-[radial-gradient(closest-side,color-mix(in_srgb,var(--brand-500)_22%,transparent),transparent)]"
      />

      <div className="mx-auto w-full max-w-[1180px] px-5 sm:px-6">
        <SectionHeader eyebrow="Proof" title="Built for agencies like yours" titleId="proof-heading" tone="dark" />

        {siteConfig.showStatsBar && (
          <dl data-stagger="" className="mx-auto mt-12 grid max-w-[980px] grid-cols-2 gap-px overflow-hidden rounded-2xl bg-white/10 md:mt-14 md:grid-cols-4">
            {stats.map((s) => (
              <div key={s.label} className="flex flex-col-reverse items-center justify-center gap-1 bg-night px-4 py-6 text-center">
                <dt className="text-xs text-white/55">{s.label}</dt>
                <dd className="font-display text-lg leading-tight font-bold text-white tabular-nums md:text-xl">{s.value}</dd>
              </div>
            ))}
          </dl>
        )}

        <div className="mt-8 grid gap-5 md:mt-10 md:grid-cols-2 md:gap-6">
          {caseStudies.map((cs, i) => (
            <Reveal
              as="article"
              key={cs.title}
              delay={i * 120}
              className="group relative flex flex-col overflow-hidden rounded-[24px] border border-white/10 bg-white/[0.04] p-6 transition-colors duration-500 hover:border-brand-400/30 hover:bg-white/[0.06] md:p-8"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-[11px] font-semibold tracking-[0.08em] text-brand-300 uppercase">Case study</p>
                  <h3 className="mt-1.5 text-2xl font-bold !text-white">{cs.title}</h3>
                </div>
                <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-full border border-white/15 text-white/60 transition-[transform,color,border-color] duration-500 group-hover:rotate-45 group-hover:border-brand-400/40 group-hover:text-brand-300">
                  <ArrowUpRight className="size-4" strokeWidth={2} aria-hidden="true" />
                </span>
              </div>
              <dl className="mt-6 flex-1">
                <Row label="Client">
                  <Placeholder tone="dark">{cs.client}</Placeholder>
                </Row>
                <Row label="Problem">
                  <Placeholder tone="dark">{cs.problem}</Placeholder>
                </Row>
                <Row label="What we built">
                  <Placeholder tone="dark">{cs.built}</Placeholder>
                </Row>
              </dl>
              <div className="mt-2 rounded-2xl bg-gradient-to-br from-brand-500/20 to-accent-400/5 p-5 ring-1 ring-brand-400/20 ring-inset">
                <p className="text-[11px] font-semibold tracking-[0.08em] text-brand-300 uppercase">Result</p>
                <p className="mt-1.5 font-display text-[26px] leading-tight font-bold tracking-[-0.02em] text-brand-300 tabular-nums md:text-[30px]">
                  {cs.result}
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        {siteConfig.showTestimonial && (
          <Reveal className="mx-auto mt-12 max-w-3xl text-center md:mt-16">
            <Quote className="mx-auto size-8 text-brand-300" strokeWidth={1.5} aria-hidden="true" />
            <blockquote className="mt-4 font-display text-2xl leading-snug font-semibold text-white md:text-3xl">
              &ldquo;[Real client quote]&rdquo;
            </blockquote>
            <div className="mt-6 flex items-center justify-center gap-3">
              {/* Avatar slot: swap for <Image src="..." width={44} height={44} alt="[Name]" /> */}
              <span className="inline-flex size-11 items-center justify-center rounded-full bg-white/10 text-white/60">
                <UserRound className="size-5" strokeWidth={1.5} aria-hidden="true" />
              </span>
              <p className="text-left text-sm">
                <span className="block font-semibold text-white">[Name]</span>
                <span className="text-white/60">[Title], [Company]</span>
              </p>
            </div>
          </Reveal>
        )}
      </div>
    </section>
  );
}
