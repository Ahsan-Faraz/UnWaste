import Image from "next/image";
import { cn } from "./ui";

/**
 * Brand logo. On light backgrounds it shows the full artwork; on dark ones the
 * deep-blue wordmark would be too faint, so it pairs the droplet mark with a
 * white wordmark instead.
 */
export function Logo({
  tone = "dark",
  className,
}: {
  tone?: "dark" | "light";
  /** Kept for existing call sites; no longer needed. */
  idSuffix?: string;
  className?: string;
}) {
  return (
    <span className={cn("relative inline-flex h-9 items-center", className)}>
      <Image
        src="/unwaste-logo.png"
        alt="UnWaste"
        width={720}
        height={199}
        loading="eager"
        className={cn(
          "h-9 w-auto transition-opacity duration-300",
          tone === "light" && "opacity-0",
        )}
      />
      <span
        aria-hidden="true"
        className={cn(
          "absolute inset-y-0 left-0 inline-flex items-center gap-1.5 transition-opacity duration-300",
          tone === "light" ? "opacity-100" : "pointer-events-none opacity-0",
        )}
      >
        <Image src="/unwaste-mark.png" alt="" loading="eager" width={168} height={192} className="h-9 w-auto" />
        <span className="font-display text-[21px] font-extrabold tracking-[-0.02em] text-white">
          UnWaste
        </span>
      </span>
    </span>
  );
}
