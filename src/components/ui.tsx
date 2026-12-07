import type { LucideIcon } from "lucide-react";
import type { CSSProperties, ReactNode } from "react";

export function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

export function Container({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn("mx-auto w-full max-w-[1180px] px-5 sm:px-6", className)}>{children}</div>;
}

export function Section({
  id,
  tone = "white",
  children,
  className,
  labelledBy,
}: {
  id?: string;
  tone?: "white" | "soft";
  children: ReactNode;
  className?: string;
  labelledBy?: string;
}) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      className={cn("py-16 md:py-24", tone === "soft" ? "bg-soft" : "bg-white", className)}
    >
      <Container>{children}</Container>
    </section>
  );
}

export function Eyebrow({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full bg-emerald-100 px-3 py-1.5 text-[11px] font-semibold tracking-[0.06em] whitespace-nowrap text-emerald-700 uppercase min-[400px]:px-3.5 min-[400px]:text-[13px] min-[400px]:tracking-[0.08em]",
        className,
      )}
    >
      {children}
    </span>
  );
}

export function H2({ id, children, className }: { id?: string; children: ReactNode; className?: string }) {
  return (
    <h2 id={id} className={cn("text-[28px] leading-[1.15] font-bold md:text-[40px]", className)}>
      {children}
    </h2>
  );
}

const iconTones = {
  emerald: "bg-emerald-100 text-emerald-700",
  leak: "bg-leak-100 text-leak-700",
} as const;

export function IconTile({
  icon: Icon,
  tone = "emerald",
  className,
}: {
  icon: LucideIcon;
  tone?: keyof typeof iconTones;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex size-11 shrink-0 items-center justify-center rounded-xl",
        iconTones[tone],
        className,
      )}
    >
      <Icon className="size-[22px]" strokeWidth={1.5} aria-hidden="true" />
    </span>
  );
}

export function Card({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={cn("rounded-[20px] border border-line bg-white p-6 shadow-soft md:p-7", className)}>
      {children}
    </div>
  );
}

/** Fades + rises into view on scroll. Pass `delay` (ms) to stagger siblings. */
export function Reveal({
  children,
  delay = 0,
  className,
  as: Tag = "div",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  as?: "div" | "li" | "article";
}) {
  return (
    <Tag
      data-reveal=""
      className={className}
      style={delay ? ({ "--reveal-delay": `${delay}ms` } as CSSProperties) : undefined}
    >
      {children}
    </Tag>
  );
}

/** Highlights a bracketed placeholder so it is obvious what still needs filling in. */
export function Placeholder({ children }: { children: ReactNode }) {
  return (
    <span className="rounded-md bg-soft box-decoration-clone px-1.5 py-0.5 text-muted ring-1 ring-line ring-inset">{children}</span>
  );
}
