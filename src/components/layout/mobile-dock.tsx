"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";

import { cn } from "@/lib/utils";
import { navItems } from "@/lib/navigation";

/**
 * Mobile bottom dock — glass, gradient hairline, sliding gradient chip
 * (shared layout animation) and spring press feedback.
 */
export function MobileDock() {
  const pathname = usePathname();

  const activeIndex = navItems.findIndex((item) =>
    item.href === "/" ? pathname === "/" : pathname.startsWith(item.href),
  );

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-0 z-50 lg:hidden">
      <div className="pointer-events-auto relative px-4 pb-[max(0.9rem,env(safe-area-inset-bottom))]">
        <motion.nav
          initial={{ y: 90, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ type: "spring", stiffness: 180, damping: 22, delay: 0.3 }}
          aria-label="ناوبری موبایل"
          className="relative mx-auto max-w-md"
        >
          {/* soft glow under the glass plate (no hard-edged backdrop) */}
          <div className="absolute inset-x-6 -bottom-3 -z-10 h-10 rounded-full bg-iris/30 blur-2xl" />

          {/* gradient border wrapper */}
          <div className="rounded-[27px] bg-[linear-gradient(160deg,color-mix(in_oklab,var(--iris)_50%,transparent),color-mix(in_oklab,var(--border)_80%,transparent)_45%,color-mix(in_oklab,var(--aqua)_40%,transparent))] p-px shadow-[0_18px_40px_-18px_rgba(0,0,0,0.45)]">
            <div className="relative overflow-hidden rounded-[26px] bg-card/60 backdrop-blur-3xl saturate-150">
              {/* top hairline + inner light */}
              <div className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-white/60 to-transparent dark:via-white/30" />
              <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(120%_80%_at_50%_-20%,rgba(255,255,255,0.10),transparent_60%)]" />

              <ul className="relative grid grid-cols-5 items-stretch px-1 py-1.5">
                {navItems.map((item, i) => {
                  const active = i === activeIndex;
                  const Icon = item.Icon;
                  return (
                    <li key={item.href} className="relative">
                      <Link
                        href={item.href}
                        aria-current={active ? "page" : undefined}
                        className={cn(
                          "group relative flex h-[3.4rem] flex-col items-center justify-center gap-1 rounded-[20px] px-1 transition-colors duration-300",
                          active ? "text-foreground" : "text-muted-foreground",
                        )}
                      >
                        {/* sliding chip */}
                        {active && (
                          <motion.span
                            layoutId="dock-chip"
                            transition={{ type: "spring", stiffness: 420, damping: 34, mass: 0.7 }}
                            className="absolute inset-x-0.5 inset-y-0 -z-0 rounded-[18px] border border-white/10 bg-[linear-gradient(165deg,color-mix(in_oklab,var(--iris)_30%,transparent),color-mix(in_oklab,var(--aqua)_14%,transparent)_70%,transparent)] shadow-[0_10px_26px_-16px_var(--iris)]"
                          >
                            <span className="absolute inset-x-3 top-0 h-px bg-gradient-to-r from-transparent via-white/80 to-transparent" />
                            <motion.span
                              aria-hidden
                              initial={{ x: "-120%" }}
                              animate={{ x: "120%" }}
                              transition={{ duration: 2.6, repeat: Infinity, repeatDelay: 3.4, ease: "easeInOut" }}
                              className="absolute inset-y-0 w-8 bg-[linear-gradient(90deg,transparent,rgba(255,255,255,0.22),transparent)]"
                            />
                          </motion.span>
                        )}

                        <span className="flex transition-transform duration-200 group-active:scale-[0.85]">
                        <motion.span
                          animate={{ scale: active ? 1.08 : 1, y: active ? -0.5 : 0 }}
                          transition={{ type: "spring", stiffness: 520, damping: 24 }}
                          className="relative flex items-center justify-center"
                        >
                          <Icon
                            strokeWidth={active ? 2.25 : 1.7}
                            className={cn(
                              "size-[19px] transition-all duration-300",
                              active && "drop-shadow-[0_0_10px_color-mix(in_oklab,var(--iris)_85%,transparent)]",
                            )}
                          />
                          <AnimatePresence>
                            {active && (
                              <motion.span
                                initial={{ scale: 0, opacity: 0 }}
                                animate={{ scale: 1, opacity: 1 }}
                                exit={{ scale: 0, opacity: 0 }}
                                className="absolute -right-2 -top-1 size-1 rounded-full bg-aqua shadow-[0_0_8px_1px_var(--aqua)]"
                              />
                            )}
                          </AnimatePresence>
                        </motion.span>
                        </span>

                        <span
                          className={cn(
                            "relative text-[11px] leading-none transition-all duration-300",
                            active ? "font-semibold" : "font-normal opacity-85",
                          )}
                        >
                          {item.short}
                        </span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        </motion.nav>
      </div>
    </div>
  );
}
