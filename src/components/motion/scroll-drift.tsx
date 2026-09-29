"use client";

import * as React from "react";
import { motion, useScroll, useTransform } from "motion/react";

import { useSafeReducedMotion } from "@/hooks/use-safe-reduced-motion";

/**
 * Element that drifts (y) and/or scales while its own box scrolls through the viewport.
 * Children are server-rendered; this component owns only the scroll-linked transform.
 */
export function ScrollDrift({
  children,
  className,
  y,
  scale,
}: {
  children: React.ReactNode;
  className?: string;
  /** [start, end] pixel offsets while scrolling */
  y?: [number, number];
  /** [start, end] scale while scrolling */
  scale?: [number, number];
}) {
  const ref = React.useRef<HTMLDivElement>(null);
  const reduce = useSafeReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const yValue = useTransform(scrollYProgress, [0, 1], y ?? [0, 0]);
  const scaleValue = useTransform(scrollYProgress, [0, 1], scale ?? [1, 1]);

  return (
    <motion.div
      ref={ref}
      className={className}
      style={reduce ? undefined : { y: yValue, scale: scaleValue }}
    >
      {children}
    </motion.div>
  );
}
