"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpLeft, Eye } from "lucide-react";

import type { Product } from "@/lib/data/content";
import { formatPrice } from "@/lib/utils";
import { WishlistButton } from "@/components/product/wishlist-button";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";

const quickSpecs: { key: keyof Product["specs"]; label: string }[] = [
  { key: "movement", label: "حرکت" },
  { key: "caliber", label: "کالیبر" },
  { key: "caseSize", label: "سایز قاب" },
  { key: "material", label: "جنس قاب" },
  { key: "glass", label: "شیشه" },
  { key: "water", label: "مقاومت آب" },
  { key: "power", label: "ذخیره انرژی" },
  { key: "strap", label: "بند" },
];

/** Quick-view trigger and dialog: the only interactive part of a product card. */
export function QuickView({ product }: { product: Product }) {
  const [quickOpen, setQuickOpen] = React.useState(false);

  return (
    <>
              <button
                type="button"
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  setQuickOpen(true);
                }}
                aria-label={`مشاهده‌ی سریع ${product.name}`}
                className="grid size-11 sm:size-9 place-items-center rounded-full border border-border bg-background/60 text-muted-foreground backdrop-blur-md transition-all duration-300 hover:scale-110 hover:text-foreground"
              >
                <Eye className="size-4" />
              </button>
        <Dialog open={quickOpen} onOpenChange={setQuickOpen}>
          <DialogContent className="max-w-3xl overflow-hidden rounded-[28px] border-border bg-card/95 p-0 backdrop-blur-xl">
            <DialogTitle className="sr-only">{product.name}</DialogTitle>
            <DialogDescription className="sr-only">
              {product.tagline} — مشاهده‌ی سریع مشخصات
            </DialogDescription>
            <div className="grid sm:grid-cols-[0.9fr_1.1fr]">
              <div className="relative h-64 sm:h-full">
                <Image
                  src={`/images/products/${product.slug}.png`}
                  alt={`ساعت مچی ${product.name}`}
                  fill
                  sizes="(max-width: 640px) 100vw, 38vw"
                  className="object-cover"
                />
                <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_top,color-mix(in_oklab,var(--card)_60%,transparent),transparent_50%)] sm:bg-[linear-gradient(to_left,color-mix(in_oklab,var(--card)_70%,transparent),transparent_55%)]" />
              </div>
              <div className="flex flex-col gap-4 p-6">
                <div>
                  <div className="flex items-center gap-2">
                    <Badge variant="glass">{product.collection}</Badge>
                    <span className="font-latin text-[11.5px] tracking-[0.2em] text-muted-foreground">
                      {product.ref}
                    </span>
                  </div>
                  <h3 className="mt-3 text-xl font-semibold tracking-tight">{product.name}</h3>
                  <p className="mt-1.5 text-[12px] leading-6 text-muted-foreground">
                    {product.description}
                  </p>
                </div>

                <dl className="grid grid-cols-2 gap-2">
                  {quickSpecs.map((s) => (
                    <div
                      key={s.key}
                      className="rounded-2xl border border-border/70 bg-background/40 px-3 py-2"
                    >
                      <dt className="text-[11px] text-muted-foreground">{s.label}</dt>
                      <dd className="mt-0.5 text-[11.5px] font-medium">{product.specs[s.key]}</dd>
                    </div>
                  ))}
                </dl>

                <div className="mt-auto flex items-center justify-between gap-3 border-t border-border/70 pt-4">
                  <span className="text-[15px] font-semibold tnum">
                    {formatPrice(product.price)}
                    <span className="mr-1 text-[11.5px] font-normal text-muted-foreground">
                      تومان
                    </span>
                  </span>
                  <div className="flex items-center gap-2">
                    <WishlistButton slug={product.slug} name={product.name} />
                    <Button asChild size="sm" variant="solid">
                      <Link href={`/collections/${product.slug}`}>
                        صفحه‌ی کامل
                        <ArrowUpLeft className="size-3.5" />
                      </Link>
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </DialogContent>
        </Dialog>

    </>
  );
}
