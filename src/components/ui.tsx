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
      className={cn("relative py-20 md:py-28", tone === "soft" ? "bg-soft" : "bg-white", className)}
    >
      <Container>{children}</Container>
    </section>
  );
}

export function Eyebrow({
  children,
  tone = "light",
  className,
}: {
  children: ReactNode;
  tone?: "light" | "dark";
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-[11px] font-semibold tracking-[0.08em] whitespace-nowrap uppercase min-[400px]:px-3.5 min-[400px]:text-[12px]",
        tone === "light" ? "bg-emerald-100 text-emerald-700" : "bg-white/10 text-emerald-200 ring-1 ring-white/15 ring-inset",
        className,
      )}
    >
      <span aria-hidden="true" className={cn("size-1.5 rounded-full", tone === "light" ? "bg-emerald-600" : "bg-emerald-300")} />
      {children}
    </span>
  );
}

/** Splits a heading into words that rise in one by one when scrolled into view. */
export function Words({ text, offset = 0 }: { text: string; offset?: number }) {
  const words = text.split(" ");
  return (
    <>
      {words.map((word, i) => (
        <span key={`${word}-${i}`} className="word" style={{ "--w": i + offset } as CSSProperties}>
          {word}
          {i < words.length - 1 ? " " : ""}
        </span>
      ))}
    </>
  );
}

export function H2({
  id,
  children,
  className,
  animate = true,
}: {
  id?: string;
  children: ReactNode;
  className?: string;
  animate?: boolean;
}) {
  return (
    <h2
      id={id}
      data-words={animate ? "" : undefined}
      className={cn("text-[30px] leading-[1.1] font-bold md:text-[44px] lg:text-[48px]", className)}
    >
      {typeof children === "string" && animate ? <Words text={children} /> : children}
    </h2>
  );
}

/** Eyebrow + animated H2 + optional intro paragraph. */
export function SectionHeader({
  eyebrow,
  title,
  titleId,
  intro,
  align = "center",
  tone = "light",
  className,
}: {
  eyebrow?: string;
  title: string;
  titleId: string;
  intro?: ReactNode;
  align?: "center" | "left";
  tone?: "light" | "dark";
  className?: string;
}) {
  return (
    <div className={cn(align === "center" ? "mx-auto max-w-[720px] text-center" : "max-w-[620px]", className)}>
      {eyebrow && (
        <Reveal variant="up">
          <Eyebrow tone={tone}>{eyebrow}</Eyebrow>
        </Reveal>
      )}
      <H2 id={titleId} className={cn("mt-5", tone === "dark" && "!text-white")}>
        {title}
      </H2>
      {intro && (
        <Reveal variant="up" delay={200}>
          <p className={cn("mt-5 text-[17px] leading-relaxed md:text-lg", tone === "dark" ? "text-white/70" : "text-body")}>
            {intro}
          </p>
        </Reveal>
      )}
    </div>
  );
}

const iconTones = {
  emerald: "bg-emerald-100 text-emerald-700",
  leak: "bg-leak-100 text-leak-700",
  dark: "bg-white/10 text-emerald-300 ring-1 ring-white/15 ring-inset",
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
      className={cn("inline-flex size-11 shrink-0 items-center justify-center rounded-xl", iconTones[tone], className)}
    >
      <Icon className="size-[22px]" strokeWidth={1.5} aria-hidden="true" />
    </span>
  );
}

/** Reveals on scroll. `variant`: up (default), scale or blur. `delay` in ms. */
export function Reveal({
  children,
  delay = 0,
  className,
  variant = "up",
  as: Tag = "div",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  variant?: "up" | "scale" | "blur";
  as?: "div" | "li" | "article" | "p";
}) {
  return (
    <Tag
      data-reveal={variant}
      className={className}
      style={delay ? ({ "--reveal-delay": `${delay}ms` } as CSSProperties) : undefined}
    >
      {children}
    </Tag>
  );
}

/** Highlights a bracketed placeholder so it is obvious what still needs filling in. */
export function Placeholder({ children, tone = "light" }: { children: ReactNode; tone?: "light" | "dark" }) {
  return (
    <span
      className={cn(
        "rounded-md box-decoration-clone px-1.5 py-0.5 ring-1 ring-inset",
        tone === "light" ? "bg-soft text-muted ring-line" : "bg-white/5 text-white/60 ring-white/15",
      )}
    >
      {children}
    </span>
  );
}

/** A window frame for product mockups. */
export function MockWindow({
  title,
  children,
  className,
}: {
  title: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("overflow-hidden rounded-[20px] border border-line bg-white shadow-window", className)}>
      <div className="flex items-center gap-3 border-b border-line bg-soft/80 px-4 py-3">
        <span aria-hidden="true" className="flex gap-1.5">
          <span className="size-2.5 rounded-full bg-[#FF5F57]" />
          <span className="size-2.5 rounded-full bg-[#FEBC2E]" />
          <span className="size-2.5 rounded-full bg-[#28C840]" />
        </span>
        <span className="truncate text-xs font-medium text-muted">{title}</span>
      </div>
      {children}
    </div>
  );
}
