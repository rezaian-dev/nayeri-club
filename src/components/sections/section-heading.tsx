import * as React from "react";
import { cn } from "@/lib/utils";
import { Reveal } from "@/components/motion/primitives";
import { MotifArt, type Motif } from "@/components/decor/motifs";

/**
 * Shared section header: an eyebrow, a display title and an optional
 * description / action.
 */
export function SectionHeading({
  eyebrow,
  title,
  description,
  action,
  align = "start",
  className,
  titleClassName,
}: {
  eyebrow: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  action?: React.ReactNode;
  align?: "start" | "center";
  className?: string;
  titleClassName?: string;
}) {
  const centered = align === "center";

  return (
    <div
      className={cn(
        "flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between",
        centered && "sm:flex-col sm:items-center sm:text-center",
        className,
      )}
    >
      <div className={cn("max-w-2xl", centered && "flex flex-col items-center")}>
        <Reveal>
          <span className="inline-flex items-center gap-2.5">
            <span className="h-px w-5 bg-gradient-to-l from-iris/70 to-transparent" />
            <span className="text-[11.5px] tracking-[0.24em] text-muted-foreground">
              {eyebrow}
            </span>
          </span>
        </Reveal>

        <h2
          className={cn(
            "mt-4 text-[1.75rem] font-semibold leading-[1.4] tracking-tight sm:text-[2.35rem]",
            titleClassName,
          )}
        >
          {title}
        </h2>

        {description && (
          <Reveal delay={0.12}>
            <p className="mt-3 max-w-xl text-[12.5px] leading-7 text-muted-foreground sm:text-[13px]">
              {description}
            </p>
          </Reveal>
        )}
      </div>

      {action && (
        <Reveal delay={0.15} className="shrink-0">
          {action}
        </Reveal>
      )}
    </div>
  );
}

/** thin separator with the house monogram in the middle */
export function SectionSeam({ className }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={cn("relative mx-auto flex max-w-6xl items-center gap-4 px-5 sm:px-8", className)}
    >
      <span className="h-px flex-1 bg-gradient-to-l from-transparent via-border to-transparent" />
      <span className="flex items-center gap-1.5 opacity-60">
        <span className="size-1 rounded-full bg-iris" />
        <span className="h-1 w-6 rounded-full bg-gradient-to-l from-iris/60 to-aqua/60" />
        <span className="size-1 rounded-full bg-aqua" />
      </span>
      <span className="h-px flex-1 bg-gradient-to-r from-transparent via-border to-transparent" />
    </div>
  );
}

/**
 * Full-bleed band. Each band owns a colour tone, a horological line-art motif
 * (see section-art.tsx), a side it bleeds from and a diagonal light sheen — so
 * every section reads as its own room rather than a repeated rectangle.
 */
export function SectionBand({
  children,
  className,
  id,
  tone = "plain",
  motif = "none",
  side = "start",
}: {
  children: React.ReactNode;
  className?: string;
  id?: string;
  tone?: "plain" | "iris" | "aqua" | "orchid";
  motif?: Motif | "none";
  side?: "start" | "end" | "center";
}) {
  const tint = `var(--tint-${tone})`;
  const accent = `var(--${tone === "plain" ? "metal-b" : tone})`;
  const fadeMask =
    "linear-gradient(to bottom, transparent, black 14%, black 86%, transparent)";
  return (
    <section
      id={id}
      className={cn("relative isolate overflow-hidden py-4 lg:py-6", className)}
      style={{ ["--band-accent" as string]: accent }}
    >
      {/* base tint with soft top/bottom falloff */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-20"
        style={{
          background: `linear-gradient(180deg, transparent, ${tint} 14%, ${tint} 86%, transparent)`,
          maskImage: fadeMask,
          WebkitMaskImage: fadeMask,
        }}
      />
      {/* diagonal light sheen — gives each band its own direction of light */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-20"
        style={{
          background:
            side === "end"
              ? `linear-gradient(115deg, transparent 30%, ${tint} 58%, transparent 80%)`
              : `linear-gradient(245deg, transparent 30%, ${tint} 58%, transparent 80%)`,
          opacity: 0.9,
        }}
      />
      {/* horological line-art */}
      {motif !== "none" && (
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 opacity-[0.5] dark:opacity-[0.36]">
          <MotifArt motif={motif} side={side} />
        </div>
      )}
      {/* hairline seams top & bottom */}
      <div aria-hidden className="absolute inset-x-0 top-0 h-px bg-gradient-to-l from-transparent via-border to-transparent" />
      <div aria-hidden className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-l from-transparent via-border to-transparent" />
      {/* gem node on the top seam */}
      <span
        aria-hidden
        className="absolute left-1/2 top-0 grid size-[15px] -translate-x-1/2 -translate-y-1/2 rotate-45 place-items-center rounded-[3px] border border-border bg-card"
      >
        <span className="size-1 rounded-full bg-[linear-gradient(120deg,var(--iris),var(--aqua))]" />
      </span>
      {children}
    </section>
  );
}
