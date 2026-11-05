import * as React from "react";
import { cn } from "@/lib/utils";
import { Reveal } from "@/components/motion/primitives";

/** Shared section header: a display title with an optional description and action. */
export function SectionHeading({
  title,
  description,
  action,
  align = "start",
  className,
  titleClassName,
}: {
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
        <h2
          className={cn(
            "text-[1.85rem] font-semibold leading-[1.3] tracking-tight sm:text-[2.6rem]",
            titleClassName,
          )}
        >
          {title}
        </h2>

        {description && (
          <Reveal delay={0.12}>
            <p className="mt-4 max-w-xl text-[13px] leading-7 text-muted-foreground sm:text-[14px]">{description}</p>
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

/** Full-width section separated by one hairline. No tint, no motif. */
export function SectionBand({ children, className, id }: { children: React.ReactNode; className?: string; id?: string }) {
  return (
    <section id={id} className={cn("relative border-t border-border py-20 lg:py-28", className)}>
      {children}
    </section>
  );
}
