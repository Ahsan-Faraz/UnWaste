import { CtaLink } from "../CtaLink";
import { H2, Reveal, Section } from "../ui";

const steps = [
  {
    title: "Free Revenue Leak Audit",
    text: "Tell us about your agency. We review your processes, reporting and lead flow, and spot where money and time are being lost.",
  },
  {
    title: "Your leak report in 72 hours",
    text: "You get a clear report showing each leak, roughly what it costs you, and how to fix it. It’s yours to keep whether or not you work with us.",
  },
  {
    title: "We build the fix",
    text: "If you want our help, we design and build the AI systems that plug the leaks, tailored to your tools and workflow.",
  },
];

export function HowItWorks() {
  return (
    <Section id="how-it-works" labelledBy="how-heading">
      <Reveal className="text-center">
        <H2 id="how-heading">From leak to fix in 3 steps</H2>
      </Reveal>

      <ol className="relative mx-auto mt-12 grid max-w-[1040px] gap-10 md:mt-16 md:grid-cols-3 md:gap-8">
        {/* Dashed connector: vertical on mobile, horizontal on desktop */}
        <span
          aria-hidden="true"
          className="absolute top-6 bottom-6 left-6 w-px border-l-2 border-dashed border-emerald-500/40 md:top-6 md:right-[16.66%] md:bottom-auto md:left-[16.66%] md:h-px md:w-auto md:border-t-2 md:border-l-0"
        />
        {steps.map((step, i) => (
          <Reveal
            as="li"
            key={step.title}
            delay={i * 100}
            className="relative grid grid-cols-[48px_1fr] gap-x-5 md:flex md:flex-col md:items-center md:text-center"
          >
            <span className="relative z-10 inline-flex size-12 items-center justify-center rounded-full bg-emerald-700 font-display text-lg font-bold text-white ring-8 ring-white tabular-nums">
              {i + 1}
            </span>
            <div className="md:mt-6">
              <h3 className="pt-2.5 text-xl font-bold md:pt-0">{step.title}</h3>
              <p className="mt-2 text-[15px] leading-relaxed md:text-base">{step.text}</p>
            </div>
          </Reveal>
        ))}
      </ol>

      <div className="mt-12 flex justify-center md:mt-16">
        <CtaLink location="how_it_works" size="lg" className="w-full sm:w-auto">
          Start My Free Audit
        </CtaLink>
      </div>
    </Section>
  );
}
