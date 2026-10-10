"use client";

import * as React from "react";
import { AnimatePresence, motion } from "motion/react";
import { Heart } from "lucide-react";

import { useWishlist } from "@/components/providers/wishlist-provider";
import { cn } from "@/lib/utils";

/**
 * دکمه‌ی علاقه‌مندی مشترک بین کارت محصول، صفحه‌ی محصول و پنل کاربری.
 * وضعیت از WishlistContext (localStorage) خوانده می‌شود.
 */
export function WishlistButton({
  slug,
  name,
  className,
}: {
  slug: string;
  name: string;
  className?: string;
}) {
  const { has, toggle } = useWishlist();
  const active = has(slug);

  return (
    <button
      type="button"
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        toggle(slug);
      }}
      aria-pressed={active}
      aria-label={active ? `حذف ${name} از علاقه‌مندی‌ها` : `افزودن ${name} به علاقه‌مندی‌ها`}
      className={cn(
        "group/heart relative grid size-11 sm:size-9 place-items-center rounded-full border backdrop-blur-md transition-all duration-300 hover:scale-110",
        active
          ? "border-transparent bg-[linear-gradient(120deg,var(--iris),var(--orchid))] text-white shadow-[0_10px_30px_-12px_var(--iris)]"
          : "border-border bg-background/60 text-muted-foreground hover:text-foreground",
        className,
      )}
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={active ? "on" : "off"}
          initial={{ scale: 0.4, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.4, opacity: 0 }}
          transition={{ type: "spring", stiffness: 500, damping: 22 }}
          className="grid place-items-center"
        >
          <Heart className={cn("size-4", active && "fill-current")} />
        </motion.span>
      </AnimatePresence>
      {active && (
        <motion.span
          aria-hidden
          initial={{ scale: 0.6, opacity: 0.8 }}
          animate={{ scale: 1.9, opacity: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="pointer-events-none absolute inset-0 rounded-full border border-iris"
        />
      )}
    </button>
  );
}
