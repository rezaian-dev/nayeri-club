"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import useEmblaCarousel from "embla-carousel-react";
import { motion } from "motion/react";
import { ArrowUpLeft, CalendarDays, ChevronLeft, ChevronRight, Clock3 } from "lucide-react";

import { SplitWords } from "@/components/motion/primitives";
import { SectionHeading } from "@/components/sections/section-heading";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useSafeReducedMotion } from "@/hooks/use-safe-reduced-motion";
import { journal } from "@/lib/data/content";
import { cn } from "@/lib/utils";

const AUTOPLAY_MS = 6500;

/**
 * "Notes from the workbench": an Embla slider of journal articles with glass arrows,
 * a gradient progress indicator and gentle autoplay. Autoplay pauses on hover and focus,
 * and stays off for visitors who prefer reduced motion.
 */
export function JournalTeaser() {
  const reduce = useSafeReducedMotion();
  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: true,
    align: "start",
    direction: "rtl",
    containScroll: "trimSnaps",
  });
  const [selected, setSelected] = React.useState(0);
  const [paused, setPaused] = React.useState(false);

  React.useEffect(() => {
    if (!emblaApi) return;
    const onSelect = () => setSelected(emblaApi.selectedScrollSnap());
    onSelect();
    emblaApi.on("select", onSelect).on("reInit", onSelect);
  }, [emblaApi]);

  // ⏱️ gentle autoplay; the timer restarts whenever the visitor moves the slider
  React.useEffect(() => {
    if (!emblaApi || paused || reduce) return;
    const id = window.setInterval(() => emblaApi.scrollNext(), AUTOPLAY_MS);
    return () => window.clearInterval(id);
  }, [emblaApi, paused, reduce, selected]);

  return (
    <section
      aria-label="یادداشت‌های ژورنال نیر‌ی"
      className="relative mx-auto max-w-6xl px-5 py-16 sm:px-8 lg:py-20"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <SectionHeading
        title={
          <>
            <SplitWords text="یادداشت‌هایی از" />{" "}
            <SplitWords text="پشتِ میزِ کار" />
          </>
        }
        action={
          <Button asChild variant="outline">
            <Link href="/journal">همه‌ی نوشته‌ها</Link>
          </Button>
        }
      />

      {/* 🎞️ the viewport bleeds to the screen edge on phones, so the cards never look cut in half */}
      <div ref={emblaRef} className="-mx-5 mt-10 overflow-hidden px-5 sm:-mx-8 sm:px-8">
        <div className="-ms-5 flex sm:-ms-6">
          {journal.map((post, i) => (
            <div key={post.slug} className="min-w-0 shrink-0 grow-0 basis-full ps-5 sm:basis-1/2 sm:ps-6 lg:basis-1/3">
              <motion.div
                initial={reduce ? false : { opacity: 0, y: 64, scale: 0.9 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ amount: 0.5 }}
                transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                className="h-full"
              >
                <Link
                  href={`/journal/${post.slug}`}
                  aria-roledescription="اسلاید"
                  aria-label={`${i + 1} از ${journal.length}: ${post.title}`}
                  className="group relative flex h-full flex-col overflow-hidden rounded-[26px] border border-border bg-card/40 p-6 backdrop-blur-sm transition-all duration-500 hover:-translate-y-1.5 hover:border-foreground/20 hover:shadow-[0_30px_60px_-30px_rgba(0,0,0,0.5)] focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-hidden"
                >
                  <div className="pointer-events-none absolute inset-x-0 top-0 h-32 bg-[radial-gradient(60%_100%_at_50%_0%,color-mix(in_oklab,var(--iris)_16%,transparent),transparent)] opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                  <div className="-mx-6 -mt-6 mb-5 overflow-hidden border-b border-border/70">
                    <Image
                      src={post.cover}
                      alt=""
                      width={1536}
                      height={1024}
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="aspect-[3/2] w-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-[1.04]"
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <Badge variant="glass">{post.category}</Badge>
                    <span className="font-latin text-[11px] tracking-[0.25em] text-muted-foreground tnum">
                      0{i + 1}
                    </span>
                  </div>

                  <h3 className="mt-5 text-[16px] font-semibold leading-7 tracking-tight">{post.title}</h3>
                  <p className="mt-2.5 line-clamp-3 text-[12.5px] leading-7 text-muted-foreground">{post.excerpt}</p>

                  <div className="mt-auto flex items-center justify-between pt-6 text-[11.5px] text-muted-foreground">
                    <span className="flex items-center gap-3">
                      <span className="flex items-center gap-1">
                        <Clock3 className="size-3" />
                        {post.reading}
                      </span>
                      <span className="flex items-center gap-1 tnum">
                        <CalendarDays className="size-3" />
                        {post.date}
                      </span>
                    </span>
                    <span className="grid size-8 place-items-center rounded-full border border-border transition-all duration-300 group-hover:border-transparent group-hover:bg-[linear-gradient(100deg,var(--iris),var(--aqua))] group-hover:text-background">
                      <ArrowUpLeft className="size-3.5" />
                    </span>
                  </div>
                </Link>
              </motion.div>
            </div>
          ))}
        </div>
      </div>

      {/* 📍 progress dots: the active one stretches into a gradient bar */}
      <div className="mt-8 flex items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          {journal.map((post, i) => (
            <button
              key={post.slug}
              type="button"
              onClick={() => emblaApi?.scrollTo(i)}
              aria-label={`رفتن به یادداشت ${i + 1}`}
              aria-current={selected === i ? "true" : undefined}
              className="grid h-6 w-7 place-items-center rounded-lg outline-hidden focus-visible:ring-2 focus-visible:ring-ring"
            >
              <span
                aria-hidden
                className={cn(
                  "block h-1.5 transition-all duration-500",
                  selected === i
                    ? "w-7 rounded-[3px] bg-[linear-gradient(90deg,var(--iris),var(--aqua))]"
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
            aria-label="یادداشت قبلی"
            onClick={() => emblaApi?.scrollPrev()}
            className="rounded-xl"
          >
            <ChevronRight className="size-4" />
          </Button>
          <Button
            variant="glass"
            size="icon"
            aria-label="یادداشت بعدی"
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
