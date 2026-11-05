"use client";

import * as React from "react";
import type { Route } from "next";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "motion/react";

import { cn } from "@/lib/utils";

type Item = { href: Route; label: string };

/** Desktop navigation: needs the current path (active item) and hover state for the sliding indicators. */
export function HeaderNav({ items }: { items: readonly Item[] }) {
  const pathname = usePathname();
  const [hovered, setHovered] = React.useState<string | null>(null);

  return (
    <nav className="hidden items-center gap-1 lg:flex" aria-label="ناوبری اصلی">
      {items.map((item) => {
        const active = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
        return (
          <Link
            key={item.href}
            href={item.href}
            onMouseEnter={() => setHovered(item.href)}
            onMouseLeave={() => setHovered(null)}
            className={cn(
              "relative rounded-xl px-4 py-2 text-[13px] transition-colors duration-300",
              active ? "text-foreground" : "text-muted-foreground hover:text-foreground",
            )}
          >
            {hovered === item.href && (
              <motion.span
                layoutId="nav-hover"
                className="absolute inset-0 -z-10 rounded-xl bg-secondary/80"
                transition={{ type: "spring", stiffness: 380, damping: 30 }}
              />
            )}
            <span className="relative">
              {item.label}
              {active && (
                <motion.span
                  layoutId="nav-active"
                  className="absolute -bottom-1.5 left-1/2 size-1 -translate-x-1/2 rounded-full bg-[linear-gradient(90deg,var(--iris),var(--aqua))]"
                  transition={{ type: "spring", stiffness: 400, damping: 30 }}
                />
              )}
            </span>
          </Link>
        );
      })}
    </nav>
  );
}
