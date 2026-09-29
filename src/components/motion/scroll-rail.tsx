"use client";

import * as React from "react";
import { motion, useScroll, useSpring, useTransform } from "motion/react";

/** Vertical rail whose fill and glow follow the scroll; children (the list) stay server-rendered. */
export function ScrollRail({ children }: { children: React.ReactNode }) {
  const ref = React.useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 70%", "end 60%"],
  });
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 28, mass: 0.4 });
  const glowY = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <div ref={ref} className="relative mt-12">
      <div className="absolute bottom-0 right-[15px] top-0 w-px bg-border md:right-1/2">
        <motion.div
          style={{ scaleY, originY: 0 }}
          className="h-full w-px bg-[linear-gradient(180deg,var(--iris),var(--aqua),var(--orchid))]"
        />
        <motion.span
          style={{ top: glowY }}
          className="absolute -right-1 size-2.5 -translate-y-1/2 rounded-full bg-aqua shadow-[0_0_18px_4px_var(--aqua)]"
        />
      </div>
      {children}
    </div>
  );
}
