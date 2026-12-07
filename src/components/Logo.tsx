import { cn } from "./ui";

/** Droplet-with-check mark + "Unwaste" wordmark. */
export function Logo({
  tone = "dark",
  idSuffix = "main",
  className,
}: {
  tone?: "dark" | "light";
  /** Keeps the gradient id unique when the logo appears more than once. */
  idSuffix?: string;
  className?: string;
}) {
  const gradientId = `logo-drop-${idSuffix}`;
  return (
    <span className={cn("inline-flex items-center gap-2", className)}>
      <svg viewBox="0 0 32 32" className="size-7 shrink-0" aria-hidden="true">
        <defs>
          <linearGradient id={gradientId} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" style={{ stopColor: "var(--accent-400)" }} />
            <stop offset="1" style={{ stopColor: "var(--brand-600)" }} />
          </linearGradient>
        </defs>
        <path
          d="M16 2.5c-.4 0-.8.2-1 .5C11.6 7.6 6 14.3 6 19.6 6 25.3 10.5 29.5 16 29.5s10-4.2 10-9.9C26 14.3 20.4 7.6 17 3c-.2-.3-.6-.5-1-.5Z"
          fill={`url(#${gradientId})`}
        />
        <path
          d="m11.2 19.4 3.3 3.2 6.4-6.6"
          fill="none"
          stroke="#fff"
          strokeWidth="2.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <span
        className={cn(
          "font-display text-[19px] font-bold tracking-[-0.02em] transition-colors duration-300",
          tone === "light" ? "text-white" : "text-ink-900",
        )}
      >
        Unwaste
      </span>
    </span>
  );
}
