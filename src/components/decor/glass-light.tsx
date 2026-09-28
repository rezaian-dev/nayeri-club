"use client";

import { useEffect } from "react";

const GLASS = ".glass, .glass-strong, .surface";

/**
 * Moves the specular highlight of the glass surface under the pointer.
 * One delegated listener drives `--lg-x` / `--lg-y` on the hovered surface,
 * so there is no per-card handler. Skipped on coarse (touch) pointers.
 */
export function GlassLight() {
  useEffect(() => {
    if (window.matchMedia("(pointer: coarse)").matches) return;

    let frame = 0;
    let target: HTMLElement | null = null;
    let x = 0;
    let y = 0;

    const paint = () => {
      frame = 0;
      if (!target) return;
      const rect = target.getBoundingClientRect();
      target.style.setProperty("--lg-x", `${((x - rect.left) / rect.width) * 100}%`);
      target.style.setProperty("--lg-y", `${((y - rect.top) / rect.height) * 100}%`);
    };

    const onMove = (event: PointerEvent) => {
      const el = event.target instanceof Element ? event.target.closest<HTMLElement>(GLASS) : null;
      if (el !== target) {
        target?.style.removeProperty("--lg-x");
        target?.style.removeProperty("--lg-y");
        target = el;
      }
      x = event.clientX;
      y = event.clientY;
      if (target && !frame) frame = requestAnimationFrame(paint);
    };

    document.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      document.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(frame);
    };
  }, []);

  return null;
}
