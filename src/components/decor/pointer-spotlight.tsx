"use client";

// 🔦 Pointer spotlight: moves with transform only, so pointer input never triggers a repaint.
import * as React from "react";
import { useSafeReducedMotion } from "@/hooks/use-safe-reduced-motion";

/** Spotlight anchor: horizontal centre, 18% from the top. Matches the static CSS position. */
const ANCHOR_Y = 0.18;

export function PointerSpotlight() {
  const reduce = useSafeReducedMotion();
  const ref = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    const el = ref.current;
    if (reduce || !el) return;

    // Offsets from the anchor, in px; the eased position is written as a transform.
    let targetX = 0;
    let targetY = 0;
    let x = 0;
    let y = 0;
    let frame = 0;

    const loop = () => {
      x += (targetX - x) * 0.09;
      y += (targetY - y) * 0.09;
      el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
      frame =
        Math.abs(targetX - x) + Math.abs(targetY - y) > 0.5 ? requestAnimationFrame(loop) : 0;
    };

    const onMove = (event: PointerEvent) => {
      targetX = event.clientX - window.innerWidth / 2;
      targetY = event.clientY - window.innerHeight * ANCHOR_Y;
      if (!frame) frame = requestAnimationFrame(loop);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [reduce]);

  return (
    <div
      ref={ref}
      aria-hidden
      className="pointer-events-none absolute left-1/2 top-[18%] size-[1040px] -translate-x-1/2 -translate-y-1/2 rounded-full will-change-transform"
      style={{
        opacity: reduce ? 0 : "var(--spot)",
        background: "radial-gradient(circle closest-side, var(--iris), transparent)",
      }}
    />
  );
}
