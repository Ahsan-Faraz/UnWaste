import Image from "next/image";
import { cn } from "./ui";

/**
 * Brand logo. "light" is the original artwork (white letters) for dark
 * backgrounds; "dark" swaps the letters to navy for light backgrounds. Both
 * are rendered so the header can cross-fade between them as it changes.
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
  const img = "h-8 w-auto transition-opacity duration-300";
  return (
    <span className={cn("relative inline-flex items-center", className)}>
      <Image
        src="/unwaste-logo-dark.png"
        alt="UnWaste"
        width={720}
        height={171}
        loading="eager"
        className={cn(img, tone === "light" && "opacity-0")}
      />
      <Image
        src="/unwaste-logo-light.png"
        alt=""
        aria-hidden="true"
        width={720}
        height={171}
        loading="eager"
        className={cn(img, "absolute inset-0", tone === "dark" && "opacity-0")}
      />
    </span>
  );
}
