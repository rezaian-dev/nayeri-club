"use client";

import * as React from "react";
import { motion } from "motion/react";
import { useSafeReducedMotion } from "@/hooks/use-safe-reduced-motion";

/**
 * Ambient page background:
 * — layered aurora blobs (iris / aqua / orchid)
 * — a faint horological rosette drifting over the top of the page
 * — film grain
 * — a soft spotlight that follows the pointer
 */
export function Background() {
  const reduce = useSafeReducedMotion();
  const spotRef = React.useRef<HTMLDivElement>(null);

  /**
   * Pointer spotlight is driven straight into CSS custom properties inside a
   * single rAF loop — no React state, so moving the pointer never re-renders
   * the tree and never costs a frame of input latency.
   */
  React.useEffect(() => {
    if (reduce) return;
    const el = spotRef.current;
    if (!el) return;

    let targetX = 50;
    let targetY = 18;
    let x = 50;
    let y = 18;
    let frame = 0;

    const write = () => {
      el.style.setProperty("--px", `${x.toFixed(2)}%`);
      el.style.setProperty("--py", `${y.toFixed(2)}%`);
    };
    write();

    const loop = () => {
      x += (targetX - x) * 0.09;
      y += (targetY - y) * 0.09;
      write();
      if (Math.abs(targetX - x) + Math.abs(targetY - y) > 0.08) {
        frame = requestAnimationFrame(loop);
      } else {
        frame = 0;
      }
    };

    const onMove = (event: PointerEvent) => {
      targetX = (event.clientX / window.innerWidth) * 100;
      targetY = (event.clientY / window.innerHeight) * 100;
      if (!frame) frame = requestAnimationFrame(loop);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [reduce]);

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      {/* base wash */}
      <div className="absolute inset-0 bg-background" />
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(120% 80% at 50% -10%, var(--wash-1), transparent 62%)",
        }}
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(80% 60% at 100% 100%, var(--wash-2), transparent 58%)",
        }}
      />

      {/* horizon sky + ground glow give the page a sense of place */}
      <div
        className="absolute inset-x-0 top-0 h-[52vh]"
        style={{ background: "linear-gradient(180deg, var(--wash-1), transparent 78%)" }}
      />
      <div
        className="absolute inset-x-0 bottom-0 h-[30vh]"
        style={{ background: "linear-gradient(0deg, var(--wash-2), transparent 75%)" }}
      />

      {/* slow aurora ribbons */}
      <div
        className="absolute -left-[10%] top-[10%] h-[32rem] w-[150%] rotate-[-14deg] blur-[90px] animate-aurora [animation-delay:-4s]"
        style={{
          opacity: "calc(var(--blob-2) * 0.85)",
          background:
            "linear-gradient(90deg, transparent, color-mix(in oklab, var(--aqua) 55%, transparent) 30%, color-mix(in oklab, var(--iris) 60%, transparent) 62%, transparent)",
        }}
      />
      <div
        className="absolute -left-[15%] top-[48%] h-[24rem] w-[160%] rotate-[10deg] blur-[100px] animate-aurora [animation-delay:-11s]"
        style={{
          opacity: "calc(var(--blob-3) * 0.9)",
          background:
            "linear-gradient(90deg, transparent, color-mix(in oklab, var(--orchid) 50%, transparent) 40%, color-mix(in oklab, var(--aqua) 45%, transparent) 75%, transparent)",
        }}
      />

      {/* aurora blobs */}
      <div
        className="absolute -top-40 right-[-12%] size-[42rem] rounded-full blur-[110px] animate-aurora"
        style={{
          opacity: "var(--blob-1)",
          background:
            "radial-gradient(circle at 30% 30%, color-mix(in oklab, var(--iris) 75%, transparent), transparent 62%)",
        }}
      />
      <div
        className="absolute bottom-[-18%] left-[-14%] size-[38rem] rounded-full blur-[120px] animate-aurora [animation-delay:-7s]"
        style={{
          opacity: "var(--blob-2)",
          background:
            "radial-gradient(circle at 60% 40%, color-mix(in oklab, var(--aqua) 65%, transparent), transparent 62%)",
        }}
      />
      <div
        className="absolute top-[38%] left-[46%] size-[26rem] rounded-full blur-[100px] animate-aurora [animation-delay:-13s]"
        style={{
          opacity: "var(--blob-3)",
          background:
            "radial-gradient(circle at 50% 50%, color-mix(in oklab, var(--orchid) 60%, transparent), transparent 65%)",
        }}
      />

      {/* faint guilloché rosette — a watch-dial texture instead of a square grid */}
      <svg
        viewBox="0 0 800 800"
        className="absolute -right-[28%] -top-[22%] size-[70rem] max-w-none opacity-[0.07] dark:opacity-[0.1]"
        fill="none"
        style={{ stroke: "var(--iris)", maskImage: "radial-gradient(closest-side, #000 40%, transparent 100%)", WebkitMaskImage: "radial-gradient(closest-side, #000 40%, transparent 100%)" }}
      >
        {Array.from({ length: 9 }, (_, k) => (
          <ellipse key={k} cx="400" cy="400" rx={120 + k * 34} ry={120 + k * 34} strokeWidth="0.8" strokeDasharray={k % 2 ? "1 7" : undefined} />
        ))}
      </svg>

      {/* pointer spotlight — always rendered so SSR and client markup match */}
      <div
        ref={spotRef}
        className="absolute inset-0"
        style={{
          opacity: reduce ? 0 : "var(--spot)",
          background:
            "radial-gradient(520px circle at var(--px, 50%) var(--py, 18%), var(--iris), transparent 70%)",
        }}
      />

      {/* grain */}
      <div className="noise absolute inset-0" />

      {/* vignette */}
      <div className="absolute inset-0 bg-[radial-gradient(125%_100%_at_50%_45%,transparent_40%,color-mix(in_oklab,var(--background)_92%,transparent)_100%)]" />
    </div>
  );
}

/** thin decorative hairline used between sections */
export function SectionDivider({ className = "" }: { className?: string }) {
  return (
    <div className={`relative mx-auto h-px w-full max-w-6xl overflow-hidden ${className}`}>
      <div className="h-px w-full bg-gradient-to-r from-transparent via-border to-transparent" />
    </div>
  );
}

/** a small orbiting dot cluster used as visual garnish */
export function OrbitGarnish({ className = "" }: { className?: string }) {
  return (
    <motion.div
      aria-hidden
      className={`pointer-events-none absolute ${className}`}
      animate={{ rotate: 360 }}
      transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
    >
      <div className="relative size-64">
        <span className="absolute left-1/2 top-0 size-1.5 -translate-x-1/2 rounded-full bg-iris shadow-[0_0_14px_2px_var(--iris)]" />
        <span className="absolute right-0 top-1/2 size-1 -translate-y-1/2 rounded-full bg-aqua/80" />
        <span className="absolute bottom-2 left-6 size-1 rounded-full bg-orchid/80" />
        <div className="absolute inset-0 rounded-full border border-border/40" />
      </div>
    </motion.div>
  );
}
