import { Quote, UserRound } from "lucide-react";
import type { ReactNode } from "react";
import { siteConfig } from "@/config/site";
import { Container, H2, Placeholder, Reveal, Section } from "../ui";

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
    <div className="grid gap-1 border-t border-line py-4 sm:grid-cols-[120px_1fr] sm:gap-4">
      <dt className="text-xs font-semibold tracking-[0.06em] text-muted uppercase sm:pt-0.5">{label}</dt>
      <dd className="text-[15px] text-ink-700">{children}</dd>
    </div>
  );
}

export function Proof() {
  return (
    <>
      <Section labelledBy="proof-heading">
        <Reveal className="text-center">
          <H2 id="proof-heading">Built for agencies like yours</H2>
        </Reveal>

        <div className="mt-10 grid gap-5 md:mt-14 md:grid-cols-2 md:gap-6">
          {caseStudies.map((cs, i) => (
            <Reveal
              as="article"
              key={cs.title}
              delay={i * 80}
              className="flex flex-col rounded-[20px] border border-line bg-white p-6 shadow-soft md:p-8"
            >
              <h3 className="text-[22px] font-bold">{cs.title}</h3>
              <dl className="mt-5 flex-1">
                <Row label="Client">
                  <Placeholder>{cs.client}</Placeholder>
                </Row>
                <Row label="Problem">
                  <Placeholder>{cs.problem}</Placeholder>
                </Row>
                <Row label="What we built">
                  <Placeholder>{cs.built}</Placeholder>
                </Row>
              </dl>
              <div className="mt-2 rounded-2xl bg-emerald-100/60 p-5 ring-1 ring-emerald-100 ring-inset">
                <p className="text-xs font-semibold tracking-[0.06em] text-emerald-700 uppercase">Result</p>
                <p className="mt-1.5 font-display text-2xl leading-tight font-bold tracking-[-0.02em] text-emerald-700 tabular-nums md:text-[28px]">
                  {cs.result}
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        {siteConfig.showTestimonial && (
          <Reveal className="mx-auto mt-12 max-w-3xl rounded-[24px] border border-line bg-soft p-8 text-center md:mt-16 md:p-10">
            <Quote className="mx-auto size-8 text-emerald-600" strokeWidth={1.5} aria-hidden="true" />
            <blockquote className="mt-4 font-display text-xl leading-snug font-semibold text-ink-900 md:text-2xl">
              &ldquo;[Real client quote]&rdquo;
            </blockquote>
            <div className="mt-6 flex items-center justify-center gap-3">
              {/* Avatar slot: swap for <Image src="..." width={44} height={44} alt="[Name]" /> */}
              <span className="inline-flex size-11 items-center justify-center rounded-full bg-line text-muted">
                <UserRound className="size-5" strokeWidth={1.5} aria-hidden="true" />
              </span>
              <p className="text-left text-sm">
                <span className="block font-semibold text-ink-900">[Name]</span>
                <span className="text-muted">[Title], [Company]</span>
              </p>
            </div>
          </Reveal>
        )}
      </Section>

      {siteConfig.showStatsBar && (
        <section aria-label="NovaSphere at a glance" className="bg-ink-900 py-12 md:py-14">
          <Container>
            <dl className="grid grid-cols-2 gap-x-6 gap-y-8 text-center md:grid-cols-4">
              {stats.map((s) => (
                <div key={s.label} className="flex flex-col-reverse items-center gap-1">
                  <dt className="text-sm text-white/70">{s.label}</dt>
                  <dd className="font-display text-lg leading-tight font-bold text-white tabular-nums sm:text-xl lg:text-2xl">
                    {s.value}
                  </dd>
                </div>
              ))}
            </dl>
          </Container>
        </section>
      )}
    </>
  );
}
