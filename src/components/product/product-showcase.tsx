"use client";

import * as React from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { Camera, Move, Sparkles } from "lucide-react";

import { Watch } from "@/components/watch/watch";
import { WishlistButton } from "@/components/product/wishlist-button";
import type { Product } from "@/lib/data/content";
import { cn } from "@/lib/utils";

type ViewDef = {
  key: string;
  label: string;
  kind: "photo" | "watch";
  bracelet?: boolean;
  macro?: boolean;
};

const viewDefs: ViewDef[] = [
  { key: "photo", label: "عکس استودیویی", kind: "photo" },
  { key: "front", label: "روی صفحه", kind: "watch" },
  { key: "bracelet", label: "با بند", kind: "watch", bracelet: true },
  { key: "macro", label: "بافتِ صفحه", kind: "watch", macro: true },
];

export function ProductShowcase({ product }: { product: Product }) {
  const [index, setIndex] = React.useState(0);
  const views = viewDefs.map((v) => ({
    ...v,
    dialStyle: v.macro ? ("guilloche" as const) : product.dialStyle,
  }));
  const view = views[index];

  return (
    <div className="relative">
      {/* stage */}
      <div className="relative overflow-hidden rounded-[32px] border border-border bg-card/40 backdrop-blur-md">
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background: `radial-gradient(70% 60% at 50% 20%, ${product.palette.accent}22, transparent 70%)`,
          }}
        />
        <div className="pointer-events-none absolute inset-0 dot-grid opacity-30" />

        <div className="relative h-[420px] sm:h-[520px]">
          <AnimatePresence mode="wait">
            {view.kind === "photo" ? (
              <motion.div
                key="photo"
                initial={{ opacity: 0, scale: 1.06, filter: "blur(12px)" }}
                animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                exit={{ opacity: 0, scale: 1.02, filter: "blur(12px)" }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="absolute inset-0"
              >
                <Image
                  src={`/images/products/${product.slug}.png`}
                  alt={`عکس استودیویی ${product.name}`}
                  fill
                  priority
                  sizes="(max-width: 1024px) 92vw, 46vw"
                  className="object-cover object-center"
                />
                <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_top,color-mix(in_oklab,var(--card)_55%,transparent),transparent_38%)]" />
              </motion.div>
            ) : (
              <motion.div
                key={view.key}
                initial={{ opacity: 0, scale: 0.94, filter: "blur(12px)" }}
                animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                exit={{ opacity: 0, scale: 0.97, filter: "blur(12px)" }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="flex h-full items-center justify-center p-8"
              >
                <Watch
                  palette={product.palette}
                  dialStyle={view.dialStyle}
                  bracelet={product.bracelet}
                  showBracelet={view.bracelet}
                  live={view.key === "front"}
                  className="h-full w-auto drop-shadow-[0_40px_60px_rgba(0,0,0,0.55)]"
                />
              </motion.div>
            )}
          </AnimatePresence>

          {/* corner meta */}
          <div className="absolute right-4 top-4 flex items-center gap-1.5 rounded-lg border border-border/70 bg-background/50 px-3 py-1.5 text-[11px] text-muted-foreground backdrop-blur-md">
            <Sparkles className="size-3 text-iris" />
            {view.kind === "photo" ? "عکاسی اختصاصی گالری نیر‌ی" : "نمای نزدیک از قطعه‌ی اصلی"}
          </div>
          <div className="absolute left-4 top-4">
            <WishlistButton slug={product.slug} name={product.name} />
          </div>
          <div className="absolute bottom-4 left-4 flex items-center gap-1.5 text-[11px] text-muted-foreground">
            <Move className="size-3" />
            برای بررسی، نشانگر را حرکت دهید
          </div>
        </div>
      </div>

      {/* view switcher */}
      <div className="mt-3 grid grid-cols-4 gap-2.5">
        {views.map((v, i) => (
          <button
            key={v.key}
            onClick={() => setIndex(i)}
            className={cn(
              "group relative overflow-hidden rounded-2xl border p-2 transition-all duration-300",
              i === index
                ? "border-transparent ring-1 ring-iris/60"
                : "border-border hover:border-foreground/25",
            )}
            aria-label={v.label}
            aria-pressed={i === index}
          >
            <span className="pointer-events-none absolute inset-0 bg-[linear-gradient(150deg,color-mix(in_oklab,var(--iris)_14%,transparent),transparent)] opacity-0 transition-opacity group-hover:opacity-100" />
            <span className="relative flex h-20 items-center justify-center overflow-hidden rounded-xl">
              {v.kind === "photo" ? (
                <Image
                  src={`/images/products/${product.slug}.png`}
                  alt=""
                  fill
                  sizes="96px"
                  className="object-cover opacity-90"
                />
              ) : (
                <Watch
                  palette={product.palette}
                  dialStyle={v.dialStyle}
                  bracelet={product.bracelet}
                  showBracelet={v.bracelet}
                  className="h-full w-auto opacity-80"
                />
              )}
            </span>
            <span className="relative mt-1 flex items-center justify-center gap-1 text-center text-[11.5px] text-muted-foreground">
              {v.kind === "photo" && <Camera className="size-2.5" />}
              {v.label}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
