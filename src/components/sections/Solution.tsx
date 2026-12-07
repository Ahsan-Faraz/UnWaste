import { SolutionShowcase } from "../SolutionShowcase";
import { SectionHeader } from "../ui";

export function Solution() {
  return (
    <section aria-labelledby="solution-heading" className="relative overflow-hidden bg-soft py-20 md:py-28">
      {/* Soft purple glow behind the product window */}
      <div
        aria-hidden="true"
        className="absolute top-1/3 left-1/2 h-[600px] w-[900px] -translate-x-1/2 bg-[radial-gradient(closest-side,color-mix(in_srgb,var(--brand-500)_14%,transparent),transparent)]"
      />
      <div className="relative mx-auto w-full max-w-[1180px] px-5 sm:px-6">
        <SectionHeader
          eyebrow="The fix"
          title="We find the leaks. Then we plug them with AI."
          titleId="solution-heading"
          intro={
            <>
              Unwaste for Marketing is built by NovaSphere, an AI engineering team that builds custom AI agents and
              automations. We don&rsquo;t just hand you a report. We build the systems that fix the leaks for good.
            </>
          }
        />
        <SolutionShowcase />
      </div>
    </section>
  );
}
