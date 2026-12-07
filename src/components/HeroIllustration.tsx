import { cn } from "./ui";

/**
 * The page's only clay-style element: a revenue funnel with a small leak.
 * Coins drip out of the crack and one is caught by a glowing emerald shield.
 * Pure SVG + CSS (no image request), animations respect prefers-reduced-motion.
 */

function Coin({ x, y, r = 13, tilt = 0.42 }: { x: number; y: number; r?: number; tilt?: number }) {
  const ry = r * tilt;
  const depth = r * 0.32;
  return (
    <g>
      <ellipse cx={x} cy={y + depth} rx={r} ry={ry} fill="#B9811B" />
      <rect x={x - r} y={y} width={r * 2} height={depth} fill="#C98F22" />
      <ellipse cx={x} cy={y} rx={r} ry={ry} fill="url(#hi-coin)" />
      <ellipse cx={x} cy={y} rx={r * 0.62} ry={ry * 0.62} fill="none" stroke="#FFE7A8" strokeWidth={1.4} opacity={0.85} />
    </g>
  );
}

function FlatCoin({ x, y, r = 9 }: { x: number; y: number; r?: number }) {
  return (
    <g>
      <circle cx={x} cy={y + 1.6} r={r} fill="#B9811B" />
      <circle cx={x} cy={y} r={r} fill="url(#hi-coin-front)" />
      <circle cx={x} cy={y} r={r * 0.58} fill="none" stroke="#FFE7A8" strokeWidth={1.3} opacity={0.9} />
    </g>
  );
}

function Sparkle({ x, y, s, delay, fill = "#FFFFFF" }: { x: number; y: number; s: number; delay: string; fill?: string }) {
  return (
    <rect
      className="animate-twinkle"
      style={{ animationDelay: delay }}
      x={x - s / 2}
      y={y - s / 2}
      width={s}
      height={s}
      rx={s * 0.28}
      fill={fill}
      transform={`rotate(45 ${x} ${y})`}
    />
  );
}

export function HeroIllustration({ className }: { className?: string }) {
  return (
    <div
      className={cn("relative", className)}
      role="img"
      aria-label="Illustration: a revenue funnel with a small leak. Coins drip out and a glowing emerald shield with a check mark catches them."
    >
      {/* Static layer: shadows, sparkles, coin stack and the shield */}
      <svg viewBox="0 0 420 320" className="block h-auto w-full" aria-hidden="true">
        <defs>
          <radialGradient id="hi-funnel" cx="0.32" cy="0.22" r="0.9">
            <stop offset="0" stopColor="#A7F3D0" />
            <stop offset="0.35" stopColor="#34D399" />
            <stop offset="0.75" stopColor="#059669" />
            <stop offset="1" stopColor="#047857" />
          </radialGradient>
          <linearGradient id="hi-rim" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#D1FAE5" />
            <stop offset="0.5" stopColor="#6EE7B7" />
            <stop offset="1" stopColor="#10B981" />
          </linearGradient>
          <radialGradient id="hi-opening" cx="0.5" cy="0.35" r="0.7">
            <stop offset="0" stopColor="#0F3B3A" />
            <stop offset="1" stopColor="#0B1B2B" />
          </radialGradient>
          <radialGradient id="hi-coin" cx="0.35" cy="0.3" r="0.8">
            <stop offset="0" stopColor="#FFE7A8" />
            <stop offset="0.45" stopColor="#F5B83D" />
            <stop offset="1" stopColor="#D99A22" />
          </radialGradient>
          <radialGradient id="hi-coin-front" cx="0.35" cy="0.3" r="0.8">
            <stop offset="0" stopColor="#FFE7A8" />
            <stop offset="0.5" stopColor="#F5B83D" />
            <stop offset="1" stopColor="#D99A22" />
          </radialGradient>
          <radialGradient id="hi-shield" cx="0.35" cy="0.25" r="0.85">
            <stop offset="0" stopColor="#6EE7B7" />
            <stop offset="0.55" stopColor="#10B981" />
            <stop offset="1" stopColor="#047857" />
          </radialGradient>
          <radialGradient id="hi-glow" cx="0.5" cy="0.5" r="0.5">
            <stop offset="0" stopColor="#6EE7B7" stopOpacity="0.75" />
            <stop offset="1" stopColor="#6EE7B7" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="hi-shadow" cx="0.5" cy="0.5" r="0.5">
            <stop offset="0" stopColor="#064E3B" stopOpacity="0.45" />
            <stop offset="1" stopColor="#064E3B" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Ground shadows (stay still while the object floats) */}
        <ellipse cx="190" cy="298" rx="120" ry="14" fill="url(#hi-shadow)" />
        <ellipse cx="322" cy="300" rx="52" ry="8" fill="url(#hi-shadow)" />

        {/* Revenue that made it through: coin stack under the spout */}
        <Coin x={180} y={284} r={20} tilt={0.36} />
        <Coin x={180} y={276} r={20} tilt={0.36} />
        <Coin x={180} y={268} r={20} tilt={0.36} />

        {/* Emerald shield catching the leak */}
        <circle cx="322" cy="246" r="62" fill="url(#hi-glow)" />
        <g>
          <path
            d="M322 202c14 8 28 11 40 11v30c0 26-17 44-40 52-23-8-40-26-40-52v-30c12 0 26-3 40-11Z"
            fill="url(#hi-shield)"
          />
          <path
            d="M296 222c3 18 9 34 22 46"
            fill="none"
            stroke="#ECFDF5"
            strokeWidth="6"
            strokeLinecap="round"
            opacity="0.5"
          />
          <path
            d="m306 247 11 11 21-22"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
        {/* The caught coin, resting on the shield */}
        <FlatCoin x={322} y={192} r={11} />
      </svg>

      {/* Floating layer: the funnel, on its own GPU layer so the idle float never repaints */}
      <div className="animate-float absolute inset-0 will-change-transform">
        <svg viewBox="0 0 420 320" className="block h-full w-full" aria-hidden="true">
          {/* Funnel body */}
          <path
            d="M70 76c0 52 88 84 92 132v34c0 7 8 11 18 11s18-4 18-11v-34c4-48 92-80 92-132Z"
            fill="url(#hi-funnel)"
          />
          {/* Clay inner highlight + shade */}
          <path
            d="M92 92c10 34 54 56 72 92"
            fill="none"
            stroke="#ECFDF5"
            strokeWidth="9"
            strokeLinecap="round"
            opacity="0.4"
          />
          <path
            d="M270 96c-14 30-52 52-64 96"
            fill="none"
            stroke="#065F46"
            strokeWidth="10"
            strokeLinecap="round"
            opacity="0.18"
          />

          {/* Rim + opening with coins inside */}
          <ellipse cx="180" cy="76" rx="112" ry="27" fill="url(#hi-rim)" />
          <ellipse cx="180" cy="76" rx="98" ry="20" fill="url(#hi-opening)" />
          <Coin x={150} y={78} r={15} />
          <Coin x={186} y={74} r={16} />
          <Coin x={222} y={80} r={14} />
          <Coin x={168} y={88} r={12} />
          <Coin x={204} y={90} r={12} />
          <ellipse cx="148" cy="62" rx="34" ry="5" fill="#FFFFFF" opacity="0.35" />

          {/* The leak: a small crack on the right side */}
          <path d="M253 128l7 5-4 4 6 5" fill="none" stroke="#064E3B" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          <ellipse cx="262" cy="143" rx="5" ry="3" fill="#064E3B" opacity="0.65" />

          {/* Spout: revenue flowing out the right way */}
          <ellipse cx="180" cy="243" rx="18" ry="5" fill="#047857" />
        </svg>
      </div>

      {/* Small animated bits (sparkles, dripping coins) kept apart so they repaint alone */}
      <svg viewBox="0 0 420 320" className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden="true">
        {/* Sparkles */}
        <Sparkle x={58} y={70} s={10} delay="0s" />
        <Sparkle x={358} y={52} s={8} delay="0.8s" fill="#A7F3D0" />
        <Sparkle x={382} y={150} s={6} delay="1.6s" />
        <Sparkle x={36} y={196} s={7} delay="2.2s" fill="#A7F3D0" />
        <Sparkle x={248} y={24} s={6} delay="1.2s" />

        {/* Coins dripping from the leak */}
        <g className="animate-drip">
          <FlatCoin x={268} y={156} r={7} />
        </g>
        <g className="animate-drip" style={{ animationDelay: "1.2s" }}>
          <FlatCoin x={274} y={160} r={6} />
        </g>
      </svg>
    </div>
  );
}
