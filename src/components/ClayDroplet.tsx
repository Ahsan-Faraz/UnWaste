import { cn } from "./ui";

const DROP_PATH =
  "M100 14c-2.6 0-5 1.3-6.5 3.4C76 42 40 86 40 128c0 38 27 70 60 70s60-32 60-70c0-42-36-86-53.5-110.6C105 15.3 102.6 14 100 14Z";

/**
 * The page's one clay element: the Unwaste droplet, sculpted in soft clay,
 * resting on still water (a leak, caught and fixed). Pure SVG, no image request.
 * It drops in once on load and then sits still: clean, no idle floating.
 */
export function ClayDroplet({ className }: { className?: string }) {
  return (
    <div className={cn("relative", className)}>
      <svg
        viewBox="0 0 200 220"
        className="drop-in relative block h-auto w-full"
        role="img"
        aria-label="The Unwaste droplet with a check mark: a leak, caught and fixed."
      >
        <defs>
          <radialGradient id="clay-body" cx="0.34" cy="0.3" r="0.85">
            <stop offset="0" style={{ stopColor: "var(--brand-200)" }} />
            <stop offset="0.32" style={{ stopColor: "var(--brand-400)" }} />
            <stop offset="0.7" style={{ stopColor: "var(--brand-500)" }} />
            <stop offset="1" style={{ stopColor: "var(--brand-700)" }} />
          </radialGradient>
          <radialGradient id="clay-rim" cx="0.5" cy="0.55" r="0.55">
            <stop offset="0.7" style={{ stopColor: "var(--brand-800)" }} stopOpacity="0" />
            <stop offset="1" style={{ stopColor: "var(--brand-800)" }} stopOpacity="0.32" />
          </radialGradient>
          <radialGradient id="clay-gloss" cx="0.5" cy="0.5" r="0.5">
            <stop offset="0" stopColor="#FFFFFF" stopOpacity="0.9" />
            <stop offset="1" stopColor="#FFFFFF" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="clay-check" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#FFFFFF" />
            <stop offset="1" style={{ stopColor: "var(--brand-50)" }} />
          </linearGradient>
        </defs>

        {/* Droplet body + clay volume shading */}
        <path d={DROP_PATH} fill="url(#clay-body)" />
        <path d={DROP_PATH} fill="url(#clay-rim)" />
        <path d="M150 122c3 36-18 66-48 72 27-13 42-40 40-71Z" style={{ fill: "var(--brand-800)" }} opacity="0.2" />

        {/* Gloss highlights */}
        <ellipse cx="74" cy="94" rx="15" ry="26" fill="url(#clay-gloss)" transform="rotate(24 74 94)" opacity="0.8" />
        <ellipse cx="88" cy="56" rx="4.5" ry="8" fill="#FFFFFF" opacity="0.65" transform="rotate(28 88 56)" />

        {/* Embossed check: soft shadow, then face */}
        <path
          d="m72 134 20 19 38-40"
          fill="none"
          style={{ stroke: "var(--brand-700)" }}
          strokeOpacity="0.4"
          strokeWidth="17"
          strokeLinecap="round"
          strokeLinejoin="round"
          transform="translate(0 4)"
        />
        <path
          d="m72 134 20 19 38-40"
          fill="none"
          stroke="url(#clay-check)"
          strokeWidth="15"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}

/** Soft mirror image of the droplet in the water. Reuses the main droplet's gradient. */
export function ClayReflection({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 220" aria-hidden="true" className={cn("block h-auto w-full -scale-y-100", className)}>
      <path d={DROP_PATH} fill="url(#clay-body)" />
    </svg>
  );
}
