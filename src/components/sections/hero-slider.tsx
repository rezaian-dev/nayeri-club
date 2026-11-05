"use client";

import * as React from "react";
import Image from "next/image";

import { useSafeReducedMotion } from "@/hooks/use-safe-reduced-motion";
import { cn } from "@/lib/utils";

export type HeroSlide = { src: string; alt: string; position: string };

const INTERVAL_MS = 7000;

/** Full-bleed background slider: slow crossfade, Ken Burns drift and a thin progress rail. */
export function HeroSlider({ slides }: { slides: readonly HeroSlide[] }) {
  const [index, setIndex] = React.useState(0);
  const reduce = useSafeReducedMotion();

  // ⏱️ advance on a timer; reduced-motion visitors keep the first frame still
  React.useEffect(() => {
    if (reduce) return;
    const id = window.setInterval(() => setIndex((i) => (i + 1) % slides.length), INTERVAL_MS);
    return () => window.clearInterval(id);
  }, [reduce, slides.length]);

  return (
    <div aria-roledescription="carousel" aria-label="تصاویر معرفی" className="absolute inset-0 -z-10 overflow-hidden">
      {slides.map((slide, i) => (
        <div
          key={slide.src}
          aria-hidden={i !== index}
          className={cn(
            "absolute inset-0 transition-opacity duration-[1800ms] ease-out",
            i === index ? "opacity-100" : "opacity-0",
          )}
        >
          <Image
            src={slide.src}
            alt={i === index ? slide.alt : ""}
            fill
            priority={i === 0}
            sizes="100vw"
            style={{ objectPosition: slide.position }}
            className={cn("object-cover", i === index && !reduce && "animate-ken-burns")}
          />
        </div>
      ))}

      <div className="absolute bottom-8 end-5 z-10 flex gap-2 sm:end-8" role="group" aria-label="انتخاب تصویر">
        {slides.map((slide, i) => (
          <button
            key={slide.src}
            type="button"
            onClick={() => setIndex(i)}
            aria-label={`تصویر ${i + 1}`}
            aria-current={i === index}
            className="relative h-1 w-10 overflow-hidden rounded-sm bg-white/25 transition-colors hover:bg-white/45"
          >
            {i === index && (
              <span
                key={index}
                className={cn("absolute inset-0 origin-left bg-white", !reduce && "animate-progress")}
                style={reduce ? undefined : { animationDuration: `${INTERVAL_MS}ms` }}
              />
            )}
          </button>
        ))}
      </div>
    </div>
  );
}
