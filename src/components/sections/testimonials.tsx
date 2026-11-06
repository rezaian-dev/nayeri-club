"use client";

import * as React from "react";
import useEmblaCarousel from "embla-carousel-react";
import { motion } from "motion/react";
import { ChevronLeft, ChevronRight, Quote, Star } from "lucide-react";

import { SplitWords } from "@/components/motion/primitives";
import { SectionHeading } from "@/components/sections/section-heading";
import { Button } from "@/components/ui/button";
import { testimonials } from "@/lib/data/content";
import { cn } from "@/lib/utils";

export function Testimonials() {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: false,
    align: "start",
    direction: "rtl",
    containScroll: false,
  });
  const [selected, setSelected] = React.useState(0);
  const [paused, setPaused] = React.useState(false);

  React.useEffect(() => {
    if (!emblaApi) return;
    const onSelect = () => setSelected(emblaApi.selectedScrollSnap());
    onSelect();
    emblaApi.on("select", onSelect).on("reInit", onSelect);
  }, [emblaApi]);

  React.useEffect(() => {
    if (!emblaApi || paused) return;
    const id = setInterval(
      () => (emblaApi.canScrollNext() ? emblaApi.scrollNext() : emblaApi.scrollTo(0)),
      6000,
    );
    return () => clearInterval(id);
  }, [emblaApi, paused]);

  return (
    <section
      aria-label="تجربه‌ی مالکان ساعت نیر‌ی"
      className="relative mx-auto max-w-6xl px-5 py-16 sm:px-8 lg:py-24"
    >
      <SectionHeading
        title={
          <>
            <SplitWords text="ساعت را ما می‌سازیم،" />
            <SplitWords text="روایت را آن‌ها" />
          </>
        }
      />

      <div
        className="mt-10 overflow-hidden"
        ref={emblaRef}
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        <div className="flex touch-pan-y gap-4">
          {testimonials.map((t, i) => (
            <div key={t.name} className="min-w-0 flex-[0_0_100%] sm:flex-[0_0_calc(50%-0.5rem)] lg:flex-[0_0_calc(33.333%-0.67rem)]">
              <motion.figure
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.06 }}
                className="group relative flex h-full flex-col justify-between overflow-hidden rounded-[28px] border border-border bg-card/50 p-6 backdrop-blur-md transition-colors hover:border-foreground/20"
              >
                <div className="pointer-events-none absolute -left-8 -top-8 size-32 rounded-full bg-iris/10 blur-2xl transition-opacity duration-500 group-hover:opacity-100 sm:opacity-60" />
                <Quote className="size-7 text-iris/40" />
                <blockquote className="mt-4 text-[13.5px] leading-8 text-foreground/85">
                  {t.quote}
                </blockquote>
                <figcaption className="mt-6 flex items-center justify-between border-t border-border/70 pt-4">
                  <div className="flex items-center gap-3">
                    <span className="grid size-10 shrink-0 place-items-center rounded-full border border-border bg-[linear-gradient(150deg,color-mix(in_oklab,var(--iris)_28%,transparent),color-mix(in_oklab,var(--aqua)_18%,transparent))] text-[11px] font-semibold">
                      {t.initials}
                    </span>
                    <div className="leading-tight">
                      <p className="text-[12.5px] font-medium">{t.name}</p>
                      <p className="mt-1 text-[11.5px] text-muted-foreground">{t.role}</p>
                    </div>
                  </div>
                  <div className="flex gap-0.5">
                    {Array.from({ length: 5 }).map((_, s) => (
                      <Star
                        key={s}
                        className="size-3 fill-amber-300/80 text-amber-300/80"
                      />
                    ))}
                  </div>
                </figcaption>
              </motion.figure>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-8 flex items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          {testimonials.map((_, i) => (
            // 🎯 24px hit area (WCAG 2.5.8) around a small visual indicator.
            <button
              key={i}
              type="button"
              onClick={() => emblaApi?.scrollTo(i)}
              aria-label={`رفتن به نظر ${i + 1}`}
              aria-current={selected === i ? "true" : undefined}
              className="grid size-6 place-items-center rounded-full outline-hidden focus-visible:ring-2 focus-visible:ring-ring"
            >
              <span
                aria-hidden
                className={cn(
                  "block h-1.5 transition-all duration-400",
                  selected === i
                    ? "w-7 rounded-xs bg-[linear-gradient(90deg,var(--iris),var(--aqua))]"
                    : "size-1.5 rounded-full bg-border hover:bg-muted-foreground/50",
                )}
              />
            </button>
          ))}
        </div>
        <div className="flex items-center gap-2">
          <Button
            variant="glass"
            size="icon"
            aria-label="نظر قبلی"
            onClick={() => emblaApi?.scrollPrev()}
            className="rounded-xl"
          >
            <ChevronRight className="size-4" />
          </Button>
          <Button
            variant="glass"
            size="icon"
            aria-label="نظر بعدی"
            onClick={() => emblaApi?.scrollNext()}
            className="rounded-xl"
          >
            <ChevronLeft className="size-4" />
          </Button>
        </div>
      </div>
    </section>
  );
}
