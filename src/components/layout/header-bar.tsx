"use client";

import * as React from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { usePathname } from "next/navigation";

import { cn } from "@/lib/utils";

/** Glass bar that condenses once the page scrolls; the only scroll-driven client code in the header. */
export function HeaderBar({ children }: { children: React.ReactNode }) {
  const { scrollY } = useScroll();
  const [condensed, setCondensed] = React.useState(false);
  const pathname = usePathname();
  // 🌑 over the full-bleed home hero the bar uses the dark palette until the page scrolls
  const overHero = pathname === "/" && !condensed;

  useMotionValueEvent(scrollY, "change", (v) => setCondensed(v > 24));

  return (
    <>
      <motion.div
        initial={{ y: -70, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
        className={cn(
          "mx-auto flex items-center justify-between gap-3 rounded-2xl border px-3 py-2 transition-all duration-500 sm:px-4",
          condensed
            ? "max-w-5xl border-border bg-background/70 shadow-[0_20px_50px_-30px_rgba(0,0,0,0.7)] backdrop-blur-xl"
            : "max-w-6xl border-transparent bg-transparent",
          overHero && "dark",
        )}
      >
        {children}
      </motion.div>

      {/* "now open" pill: desktop only, appears on scroll */}
      <AnimatePresence>
        {condensed && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="pointer-events-none absolute left-1/2 top-full mt-3 hidden -translate-x-1/2 lg:block"
          >
            <span className="flex items-center gap-2 rounded-lg border border-border bg-background/70 px-3 py-1 text-[11px] text-muted-foreground backdrop-blur-xl">
              <span className="relative flex size-1.5">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400/70" />
                <span className="relative inline-flex size-1.5 rounded-full bg-emerald-400" />
              </span>
              گالری تهران باز است، ۱۱ تا ۲۰
            </span>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
