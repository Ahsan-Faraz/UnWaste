import { ArrowRight } from "lucide-react";
import { CtaLink } from "../CtaLink";
import { StepsTrack } from "../StepsTrack";
import { Reveal, SectionHeader } from "../ui";

export function HowItWorks() {
  return (
    <section id="how-it-works" aria-labelledby="how-heading" className="relative bg-white py-20 md:py-28">
      <div className="mx-auto w-full max-w-[1180px] px-5 sm:px-6">
        <SectionHeader eyebrow="How it works" title="From leak to fix in 3 steps" titleId="how-heading" />
        <StepsTrack />
        <Reveal className="mt-12 flex justify-center md:mt-16">
          <CtaLink location="how_it_works" size="lg" className="group w-full sm:w-auto">
            Start My Free Audit
            <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" strokeWidth={2} aria-hidden="true" />
          </CtaLink>
        </Reveal>
      </div>
    </section>
  );
}
