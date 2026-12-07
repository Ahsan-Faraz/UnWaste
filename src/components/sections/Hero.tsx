import { ArrowDown } from "lucide-react";
import { CtaLink } from "../CtaLink";
import { HeroIllustration } from "../HeroIllustration";
import { Container, Eyebrow, cn } from "../ui";

export function Hero() {
  return (
    <section
      id="hero"
      aria-labelledby="hero-heading"
      className="relative isolate overflow-hidden bg-[linear-gradient(180deg,#0B1B2B_0%,#0F3B3A_45%,#10B981_100%)] pt-28 md:pt-36"
    >
      <Container className="relative z-10 flex flex-col items-center text-center">
        <Eyebrow>For performance &amp; paid media agencies</Eyebrow>

        <h1
          id="hero-heading"
          className="mt-6 max-w-[17ch] text-[36px] leading-[1.08] font-bold !text-white sm:text-[44px] md:text-[56px] lg:text-[62px]"
        >
          Your agency is leaking revenue. We&rsquo;ll show you where.
        </h1>

        <p className="mt-5 max-w-[620px] text-base leading-relaxed text-white/85 md:mt-6 md:text-lg">
          Wasted ad spend, leads that never get followed up, and hours lost to manual reporting all eat
          your margin. Unwaste for Marketing finds those leaks and fixes them with AI.
        </p>

        <div className="mt-8 flex w-full flex-col items-center gap-3 sm:w-auto sm:flex-row sm:gap-4">
          <CtaLink location="hero" size="lg" className="w-full sm:w-auto">
            Get My Free Revenue Leak Audit
          </CtaLink>
          <a
            href="#how-it-works"
            className="inline-flex h-14 w-full items-center justify-center gap-2 rounded-full border border-white/30 px-7 text-base font-semibold text-white transition-colors duration-200 hover:border-white/60 hover:bg-white/10 sm:w-auto"
          >
            See how it works
            <ArrowDown className="size-4" strokeWidth={2} aria-hidden="true" />
          </a>
        </div>

        <ul className="mt-5 flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 text-[13px] text-white/75 sm:text-sm">
          {["Free", "No commitment", "Report delivered in 72 hours"].map((item, i) => (
            <li
              key={item}
              className={cn(
                "flex items-center justify-center gap-2.5 whitespace-nowrap",
                i === 2 && "basis-full min-[420px]:basis-auto",
              )}
            >
              {i > 0 && (
                <span aria-hidden="true" className={cn(i === 2 && "hidden min-[420px]:inline")}>
                  ·
                </span>
              )}
              {item}
            </li>
          ))}
        </ul>

        <div className="relative mt-10 w-full max-w-[420px] md:mt-12">
          <div
            aria-hidden="true"
            className="absolute inset-[-12%] -z-10 rounded-full bg-[radial-gradient(closest-side,rgb(255_255_255/0.2),transparent)]"
          />
          <HeroIllustration className="relative h-auto w-full" />
        </div>
      </Container>

      {/* Layered emerald waves fading into the white section below */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 160"
        preserveAspectRatio="none"
        className="relative z-0 -mt-16 -mb-px block h-[90px] w-full md:-mt-20 md:h-[150px]"
      >
        <path d="M0 64c180-40 360-48 540-16s360 56 540 32 270-56 360-48v128H0Z" fill="#34D399" opacity="0.55" />
        <path d="M0 92c200-36 400-36 600-6s380 44 560 18 220-40 280-38v94H0Z" fill="#6EE7B7" opacity="0.75" />
        <path d="M0 116c220-26 420-24 620 2s400 30 560 10 200-26 260-24v56H0Z" fill="#A7F3D0" />
        <path d="M0 138c240-16 480-14 720 4s480 16 720-2v20H0Z" fill="#FFFFFF" />
      </svg>
    </section>
  );
}
