"use client";

import * as React from "react";
import { flushSync } from "react-dom";
import { useTheme } from "next-themes";
import { Moon, Sun } from "lucide-react";

import { useMounted } from "@/components/watch/watch";
import { cn } from "@/lib/utils";

/**
 * One quiet icon button. The sun and moon cross-fade and rotate into place,
 * and the switch to the other theme spreads outward from the click point via
 * the View Transitions API (falls back to an instant switch where unsupported
 * or when reduced motion is requested).
 */
export function ThemeToggle({ className }: { className?: string }) {
  const { resolvedTheme, setTheme } = useTheme();
  const mounted = useMounted();
  const dark = mounted && resolvedTheme === "dark";

  const toggle = (event: React.MouseEvent<HTMLButtonElement>) => {
    const next = dark ? "light" : "dark";
    const doc = document as Document & { startViewTransition?: (cb: () => void) => unknown };
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!doc.startViewTransition || reduce) {
      setTheme(next);
      return;
    }
    const x = event.clientX;
    const y = event.clientY;
    const radius = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));
    const style = document.documentElement.style;
    style.setProperty("--vt-x", `${x}px`);
    style.setProperty("--vt-y", `${y}px`);
    style.setProperty("--vt-r", `${radius}px`);
    doc.startViewTransition(() => flushSync(() => setTheme(next)));
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={dark ? "فعال‌سازی حالت روشن" : "فعال‌سازی حالت تیره"}
      aria-pressed={dark}
      title={dark ? "حالت روشن" : "حالت تیره"}
      className={cn(
        "group relative grid size-10 shrink-0 place-items-center overflow-hidden rounded-full border border-border bg-card/60 text-foreground shadow-xs backdrop-blur-md",
        "transition-[transform,border-color,background-color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-foreground/25 active:scale-95",
        "focus-visible:outline-hidden focus-visible:ring-[3px] focus-visible:ring-iris/30",
        className,
      )}
    >
      <span
        aria-hidden
        className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_50%_0%,rgba(139,125,255,0.28),transparent_70%)] opacity-0 transition-opacity duration-500 group-hover:opacity-100"
      />
      <Sun
        aria-hidden
        strokeWidth={1.8}
        className={cn(
          "absolute size-[18px] text-amber-500 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
          dark ? "rotate-0 scale-100 opacity-100" : "-rotate-90 scale-0 opacity-0",
        )}
      />
      <Moon
        aria-hidden
        strokeWidth={1.8}
        className={cn(
          "absolute size-[17px] text-iris transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
          dark ? "rotate-90 scale-0 opacity-0" : "rotate-0 scale-100 opacity-100",
        )}
      />
    </button>
  );
}
