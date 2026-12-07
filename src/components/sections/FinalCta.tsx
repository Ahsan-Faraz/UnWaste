import { CtaLink } from "../CtaLink";
import { Container, Reveal } from "../ui";

export function FinalCta() {
  return (
    <section aria-labelledby="final-cta-heading" className="bg-white pb-16 md:pb-24">
      <Container>
        <Reveal className="relative isolate overflow-hidden rounded-[32px] bg-[linear-gradient(135deg,#0B1B2B_0%,#0F3B3A_55%,#047857_100%)] px-6 py-14 text-center md:px-12 md:py-20">
          <div
            aria-hidden="true"
            className="absolute -top-32 left-1/2 -z-10 h-80 w-[44rem] max-w-none -translate-x-1/2 bg-[radial-gradient(closest-side,rgb(16_185_129/0.28),transparent)]"
          />
          <h2 id="final-cta-heading" className="text-[28px] leading-[1.15] font-bold !text-white md:text-[40px]">
            Stop the leaks. Keep the revenue.
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-white/85 md:text-lg">
            Find out where your agency is losing money. It&rsquo;s free and takes 72 hours.
          </p>
          <CtaLink location="final_cta" variant="white" size="lg" className="mt-8 w-full sm:w-auto">
            Get My Free Revenue Leak Audit
          </CtaLink>
        </Reveal>
      </Container>
    </section>
  );
}
