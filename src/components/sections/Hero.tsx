import { ArrowRight } from "lucide-react";
import type { CSSProperties } from "react";
import { ClayDroplet, ClayReflection } from "../ClayDroplet";
import { CtaLink } from "../CtaLink";
import { Container } from "../ui";

const d = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;
const ring = (s: number) => ({ "--r": `${s}s` }) as CSSProperties;

/**
 * One idea, one screen: a dark sky, a still sea, and the clay droplet resting on it.
 * The leak, caught. Slow rings spread across the water; nothing else moves.
 * Everything is sized from the viewport height so it always fits on one screen.
 */
export function Hero() {
  return (
    <section
      id="hero"
      aria-labelledby="hero-heading"
      className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-[linear-gradient(180deg,var(--night-deep)_0%,var(--night)_45%,var(--night-tint)_100%)]"
    >
      {/* Theme light in the sky (only visible in the NovaSphere theme) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-[-20%] left-1/2 -z-10 aspect-square w-[min(1100px,150vw)] -translate-x-1/2 bg-[radial-gradient(closest-side,var(--sky-glow),transparent)]"
      />

      <Container className="relative flex flex-col items-center pt-[clamp(5.25rem,13svh,8.5rem)] text-center">
        <p
          className="hero-in text-[11px] font-semibold tracking-[0.2em] text-brand-300/90 uppercase sm:text-xs"
          style={d(0)}
        >
          For performance &amp; paid media agencies
        </p>

        <h1
          id="hero-heading"
          className="hero-in mt-[clamp(0.75rem,2.5svh,1.5rem)] text-[34px] leading-[1.04] font-bold tracking-[-0.04em] !text-white min-[400px]:text-[38px] sm:text-[52px] md:text-[length:min(64px,8.5svh)] lg:text-[length:min(78px,9svh)]"
          style={d(80)}
        >
          Your agency is{" "}
          <span className="pr-[0.04em] font-serif text-[1.08em] font-normal tracking-[-0.01em] text-brand-300 italic">
            leaking revenue.
          </span>
          <br className="hidden sm:block" /> We&rsquo;ll show you where.
        </h1>

        <p
          className="hero-in mt-[clamp(0.75rem,2.5svh,1.5rem)] max-w-[560px] text-[15px] leading-relaxed text-white/65 sm:text-lg"
          style={d(180)}
        >
          Wasted ad spend, leads that never get followed up, and hours lost to manual reporting all eat your
          margin. Unwaste for Marketing finds those leaks and fixes them with AI.
        </p>

        <div className="hero-in mt-[clamp(1.25rem,4svh,2.25rem)] flex w-full flex-col items-center sm:w-auto" style={d(280)}>
          <CtaLink location="hero" variant="white" size="lg" className="group w-full sm:w-auto">
            Get My Free Revenue Leak Audit
            <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" strokeWidth={2} aria-hidden="true" />
          </CtaLink>
          <ul className="mt-3 flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-[13px] text-white/55 sm:mt-4 sm:gap-x-2.5">
            {["Free", "No commitment", "Report delivered in 72 hours"].map((item, i) => (
              <li key={item} className="flex items-center gap-2.5 whitespace-nowrap">
                {i > 0 && (
                  <span aria-hidden="true" className="hidden sm:inline">
                    ·
                  </span>
                )}
                {item}
              </li>
            ))}
          </ul>
        </div>
      </Container>

      {/* The stage: horizon, still water, the droplet and its reflection */}
      <div aria-hidden="true" className="pointer-events-none relative min-h-[clamp(140px,27svh,420px)] flex-1 [@media(max-height:640px)]:min-h-[120px]">
        {/* Light rising from the horizon behind the droplet */}
        <div className="absolute bottom-[44%] left-1/2 aspect-[2/1] w-[min(1000px,160vw)] -translate-x-1/2 translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,color-mix(in_srgb,var(--brand-400)_32%,transparent),transparent)]" />

        {/* Water: bright at the horizon, fading to the page below */}
        <div className="absolute inset-x-0 bottom-0 h-[44%] bg-[linear-gradient(180deg,var(--brand-800)_0%,var(--brand-600)_16%,var(--brand-400)_36%,var(--brand-200)_64%,var(--brand-50)_86%,#FFFFFF_100%)]" />
        {/* Haze where sea meets sky */}
        <div className="absolute inset-x-0 bottom-[44%] h-[18%] bg-[linear-gradient(180deg,transparent,color-mix(in_srgb,var(--brand-500)_18%,transparent))]" />
        <div className="absolute inset-x-0 bottom-[44%] h-px bg-gradient-to-r from-transparent via-brand-200/70 to-transparent" />

        {/* Rings spreading slowly from where the droplet rests */}
        {[0, 2.5, 5].map((s) => (
          <div
            key={s}
            className="absolute bottom-[22%] left-1/2 aspect-[7/1] w-[min(1100px,190vw)] -translate-x-1/2 translate-y-1/2"
          >
            <span className="ripple-ring block size-full rounded-[50%] border border-white/80" style={ring(s)} />
          </div>
        ))}

        {/* Reflection, then the droplet itself (its base sits on the 22% line) */}
        <div className="absolute top-[78%] left-1/2 aspect-[200/220] h-[56%] max-h-[260px] -translate-x-1/2 -translate-y-[10%] opacity-30 [mask-image:linear-gradient(180deg,black,transparent_55%)]">
          <ClayReflection />
        </div>
        <div className="absolute bottom-[22%] left-1/2 aspect-[200/220] h-[56%] max-h-[260px] -translate-x-1/2 translate-y-[10%]">
          <ClayDroplet />
        </div>
      </div>
    </section>
  );
}
