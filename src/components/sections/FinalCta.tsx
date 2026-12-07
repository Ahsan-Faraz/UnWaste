import { ArrowRight } from "lucide-react";
import { CtaLink } from "../CtaLink";
import { Container, Reveal, Words } from "../ui";

export function FinalCta() {
  return (
    <section aria-labelledby="final-cta-heading" className="bg-white py-16 md:py-24">
      <Container>
        <Reveal
          variant="scale"
          className="relative isolate overflow-hidden rounded-[32px] bg-[linear-gradient(160deg,var(--night)_0%,var(--night-tint)_45%,var(--brand-600)_100%)] px-6 pt-16 pb-36 text-center md:px-12 md:pt-24 md:pb-44"
        >
          {/* Slow aurora light (transform-only animation) */}
          <div
            aria-hidden="true"
            className="aurora absolute -top-1/2 left-1/4 -z-10 h-[140%] w-[70%] bg-[radial-gradient(closest-side,color-mix(in_srgb,var(--brand-400)_35%,transparent),transparent)]"
          />

          <h2
            id="final-cta-heading"
            data-words=""
            className="mx-auto max-w-[14ch] text-[34px] leading-[1.05] font-bold tracking-[-0.035em] !text-white sm:text-5xl md:text-[60px]"
          >
            <Words text="Stop the leaks." />{" "}
            <span className="bg-gradient-to-r from-brand-200 to-accent-400 bg-clip-text text-transparent">
              <Words text="Keep the revenue." offset={3} />
            </span>
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-white/75 md:text-lg">
            Find out where your agency is losing money. It&rsquo;s free and takes 72 hours.
          </p>
          <CtaLink location="final_cta" variant="white" size="lg" className="group mt-9 w-full sm:w-auto">
            Get My Free Revenue Leak Audit
            <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" strokeWidth={2} aria-hidden="true" />
          </CtaLink>

          {/* Echo of the hero waves */}
          <svg
            aria-hidden="true"
            viewBox="0 0 1200 140"
            preserveAspectRatio="none"
            className="absolute inset-x-0 bottom-0 -z-10 h-24 w-full md:h-32"
          >
            <path d="M0 50C200 20 400 10 600 22s400 34 600 14v104H0Z" style={{ fill: "var(--brand-400)" }} fillOpacity="0.25" />
            <path d="M0 78c240-24 460-28 680-12s380 16 520 2v72H0Z" style={{ fill: "var(--brand-400)" }} fillOpacity="0.45" />
            <path d="M0 104c280-14 560-16 820-6s280 10 380 4v38H0Z" style={{ fill: "var(--brand-500)" }} fillOpacity="0.8" />
          </svg>
        </Reveal>
      </Container>
    </section>
  );
}
