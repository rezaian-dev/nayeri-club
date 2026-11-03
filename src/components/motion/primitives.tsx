"use client";

import * as React from "react";
import { motion, useInView, useMotionValue, useSpring, useScroll, useTransform, animate, type Variants, type MotionProps } from "motion/react";
import { useSafeReducedMotion } from "@/hooks/use-safe-reduced-motion";
import { cn } from "@/lib/utils";

/* -------------------------------------------------------------------------- */
/*  Reveal — scroll-triggered entrance                                          */
/* -------------------------------------------------------------------------- */

type RevealProps = {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  x?: number;
  blur?: boolean;
  once?: boolean;
  duration?: number;
  as?: "div" | "section" | "span" | "li" | "article" | "header";
} & Omit<MotionProps, "initial" | "animate" | "whileInView">;

export function Reveal({
  children,
  className,
  delay = 0,
  y = 26,
  x = 0,
  blur = true,
  once = true,
  duration = 0.7,
  as = "div",
  ...rest
}: RevealProps) {
  const reduce = useSafeReducedMotion();
  const Comp = motion[as] as typeof motion.div;

  return (
    <Comp
      className={className}
      initial={reduce ? { opacity: 0 } : { opacity: 0, y, x, filter: blur ? "blur(10px)" : "none" }}
      whileInView={{ opacity: 1, y: 0, x: 0, filter: "blur(0px)" }}
      viewport={{ once, margin: "-12% 0px -12% 0px" }}
      transition={{ duration, delay, ease: [0.22, 1, 0.36, 1] }}
      {...rest}
    >
      {children}
    </Comp>
  );
}

/* -------------------------------------------------------------------------- */
/*  Stagger list                                                               */
/* -------------------------------------------------------------------------- */

export const staggerContainer: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.05 } },
};

export const staggerItem: Variants = {
  hidden: { opacity: 0, y: 24, filter: "blur(8px)" },
  show: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
  },
};

export function Stagger({
  children,
  className,
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <motion.div
      className={className}
      variants={{
        hidden: {},
        show: { transition: { staggerChildren: 0.09, delayChildren: delay } },
      }}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-10% 0px" }}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <motion.div className={className} variants={staggerItem}>
      {children}
    </motion.div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Magnetic — pointer-following pull                                          */
/* -------------------------------------------------------------------------- */

export function Magnetic({
  children,
  strength = 0.28,
  className,
}: {
  children: React.ReactNode;
  strength?: number;
  className?: string;
}) {
  const ref = React.useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 220, damping: 18, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 220, damping: 18, mass: 0.4 });
  const reduce = useSafeReducedMotion();

  function onMove(e: React.PointerEvent) {
    if (reduce || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    x.set((e.clientX - (rect.left + rect.width / 2)) * strength);
    y.set((e.clientY - (rect.top + rect.height / 2)) * strength);
  }

  return (
    <motion.div
      ref={ref}
      className={cn("inline-flex", className)}
      style={{ x: sx, y: sy }}
      onPointerMove={onMove}
      onPointerLeave={() => {
        x.set(0);
        y.set(0);
      }}
    >
      {children}
    </motion.div>
  );
}

/* -------------------------------------------------------------------------- */
/*  3D tilt card                                                               */
/* -------------------------------------------------------------------------- */

export function Tilt({
  children,
  className,
  max = 9,
  glare = true,
}: {
  children: React.ReactNode;
  className?: string;
  max?: number;
  glare?: boolean;
}) {
  const ref = React.useRef<HTMLDivElement>(null);
  const rx = useSpring(0, { stiffness: 160, damping: 18 });
  const ry = useSpring(0, { stiffness: 160, damping: 18 });
  const [glarePos, setGlarePos] = React.useState({ x: 50, y: 50, o: 0 });
  const reduce = useSafeReducedMotion();

  function onMove(e: React.PointerEvent) {
    if (reduce || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    ry.set((px - 0.5) * max * 2);
    rx.set(-(py - 0.5) * max * 2);
    setGlarePos({ x: px * 100, y: py * 100, o: 1 });
  }

  return (
    <motion.div
      ref={ref}
      className={cn("relative perspective", className)}
      // 🧱 Flat transform: children are 2D, so the card's rounded clipping stays intact.
      style={{ rotateX: rx, rotateY: ry, transformStyle: "flat" }}
      onPointerMove={onMove}
      onPointerLeave={() => {
        rx.set(0);
        ry.set(0);
        setGlarePos((p) => ({ ...p, o: 0 }));
      }}
    >
      {children}
      {glare && (
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 rounded-[inherit] transition-opacity duration-500"
          style={{
            opacity: glarePos.o * 0.5,
            background: `radial-gradient(420px circle at ${glarePos.x}% ${glarePos.y}%, rgba(255,255,255,0.16), transparent 62%)`,
          }}
        />
      )}
    </motion.div>
  );
}

/* -------------------------------------------------------------------------- */
/*  CountUp                                                                    */
/* -------------------------------------------------------------------------- */

export function CountUp({
  to,
  decimals = 0,
  suffix = "",
  className,
  duration = 1.8,
}: {
  to: number;
  decimals?: number;
  suffix?: string;
  className?: string;
  duration?: number;
}) {
  const ref = React.useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-15% 0px" });
  const [value, setValue] = React.useState(0);
  const reduce = useSafeReducedMotion();

  React.useEffect(() => {
    if (!inView || reduce) return;
    const controls = animate(0, to, {
      duration,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => setValue(v),
    });
    return () => controls.stop();
  }, [inView, to, duration, reduce]);

  // with reduced motion we skip the animation entirely and render the final number
  const current = reduce ? to : value;

  const formatted = React.useMemo(
    () =>
      new Intl.NumberFormat("fa-IR", {
        maximumFractionDigits: decimals,
        minimumFractionDigits: decimals,
      }).format(current),
    [current, decimals],
  );

  return (
    <span ref={ref} className={cn("tnum", className)}>
      {formatted}
      {suffix}
    </span>
  );
}

/* -------------------------------------------------------------------------- */
/*  Marquee                                                                    */
/* -------------------------------------------------------------------------- */

export function Marquee({
  children,
  reverse = false,
  className,
  pauseOnHover = true,
}: {
  children: React.ReactNode;
  reverse?: boolean;
  className?: string;
  pauseOnHover?: boolean;
}) {
  return (
    <div className={cn("group relative flex overflow-hidden", className)}>
      <div
        className={cn(
          "flex w-max shrink-0 items-center",
          reverse ? "animate-marquee-reverse" : "animate-marquee",
          pauseOnHover && "group-hover:[animation-play-state:paused]",
        )}
      >
        {children}
        {children}
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Scroll progress bar                                                        */
/* -------------------------------------------------------------------------- */

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 26, mass: 0.3 });
  return (
    <motion.div
      aria-hidden
      style={{ scaleX }}
      className="fixed inset-x-0 top-0 z-[60] h-[2px] origin-right bg-[linear-gradient(90deg,var(--iris),var(--aqua),var(--orchid))]"
    />
  );
}

/* -------------------------------------------------------------------------- */
/*  Parallax wrapper                                                           */
/* -------------------------------------------------------------------------- */

export function Parallax({
  children,
  amount = 60,
  className,
}: {
  children: React.ReactNode;
  amount?: number;
  className?: string;
}) {
  const ref = React.useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [amount, -amount]);
  const reduce = useSafeReducedMotion();

  return (
    <div ref={ref} className={className}>
      <motion.div style={reduce ? undefined : { y }}>{children}</motion.div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Split words heading                                                        */
/* -------------------------------------------------------------------------- */

export function SplitWords({
  text,
  className,
  wordClassName,
  delay = 0,
  shift = 46,
}: {
  text: string;
  className?: string;
  wordClassName?: string;
  delay?: number;
  /** vertical offset (px) the words rise from — px on purpose, % is unreliable here */
  shift?: number;
}) {
  const ref = React.useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-8% 0px -8% 0px" });
  const reduce = useSafeReducedMotion();
  const words = text.split(" ");

  return (
    <span ref={ref} className={cn("inline-block", className)}>
      {words.map((word, i) => (
        <span
          key={`${word}-${i}`}
          className="inline-block overflow-hidden pb-1 align-bottom"
        >
          <motion.span
            className={cn("inline-block", wordClassName)}
            initial={{ y: shift, opacity: 0 }}
            animate={
              reduce
                ? { y: 0, opacity: 1 }
                : inView
                  ? { y: 0, opacity: 1 }
                  : { y: shift, opacity: 0 }
            }
            transition={{
              duration: 0.85,
              delay: delay + i * 0.055,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            {word}
            {i < words.length - 1 ? "\u00A0" : ""}
          </motion.span>
        </span>
      ))}
    </span>
  );
}
