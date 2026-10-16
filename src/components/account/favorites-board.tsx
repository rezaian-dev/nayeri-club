"use client";

import * as React from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowUpLeft, Heart } from "lucide-react";

import { products } from "@/lib/data/content";
import { useWishlist } from "@/components/providers/wishlist-provider";
import { ProductCard } from "@/components/product/product-card";
import { Button } from "@/components/ui/button";
import { Panel } from "@/components/account/boards";
import { useMounted } from "@/components/watch/watch";

export function FavoritesBoard() {
  const wishlist = useWishlist();
  const mounted = useMounted();
  const favorites = products.filter((p) => wishlist.items.includes(p.slug));

  if (!mounted) {
    return (
      <div className="grid gap-5 sm:grid-cols-2">
        {[0, 1].map((i) => (
          <div key={i} className="h-96 animate-pulse rounded-[28px] border border-border bg-card/40" />
        ))}
      </div>
    );
  }

  if (favorites.length === 0) {
    return (
      <Panel className="flex flex-col items-center gap-4 py-16 text-center">
        <span className="grid size-14 place-items-center rounded-2xl border border-border bg-background/50 text-muted-foreground">
          <Heart className="size-5" />
        </span>
        <div>
          <h2 className="text-[15px] font-semibold">هنوز چیزی انتخاب نکرده‌اید</h2>
          <p className="mx-auto mt-2 max-w-sm text-[11.5px] leading-6 text-muted-foreground">
            روی نشانِ قلبِ هر محصول بزنید تا این‌جا جمع شود؛ فهرست شما روی همین دستگاه ذخیره
            می‌ماند و در کارتنمای محصول هم دیده می‌شود.
          </p>
        </div>
        <Button asChild variant="solid" className="gap-2">
          <Link href="/collections">
            مرور مجموعه‌ها
            <ArrowUpLeft className="size-4" />
          </Link>
        </Button>
      </Panel>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-3">
        <p className="text-[12px] text-muted-foreground">
          <span className="font-semibold text-foreground tnum">
            {favorites.length.toLocaleString("fa-IR")}
          </span>
          قطعه در فهرست شما
        </p>
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        {favorites.map((product, i) => (
          <motion.div
            key={product.slug}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: i * 0.07, ease: [0.22, 1, 0.36, 1] }}
          >
            <ProductCard product={product} index={0} />
          </motion.div>
        ))}
      </div>
    </div>
  );
}
