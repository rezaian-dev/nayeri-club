import Image from "next/image";
import Link from "next/link";
import { article as MotionArticle, span as MotionSpan } from "motion/react-client";
import { ArrowUpLeft, Diamond, Gauge, Layers3 } from "lucide-react";

import type { Product } from "@/lib/data/content";
import { formatPrice } from "@/lib/utils";
import { WishlistButton } from "@/components/product/wishlist-button";
import { Badge } from "@/components/ui/badge";
import { Tilt } from "@/components/motion/primitives";
import { QuickView } from "@/components/product/quick-view";


export function ProductCard({
  product,
  index = 0,
}: {
  product: Product;
  index?: number;
}) {
  return (
    // 🔲 Same 28px radius as the card, so the hover glare never shows square corners.
    <Tilt max={6} className="h-full rounded-[28px]">
      <MotionArticle
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-8% 0px" }}
        transition={{ duration: 0.7, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
        className="group relative flex h-full flex-col overflow-hidden rounded-[28px] border border-border bg-card/60 backdrop-blur-sm transition-all duration-500 hover:border-foreground/20 hover:shadow-[0_40px_90px_-50px_rgba(0,0,0,0.8)]"
      >
        {/* full-card link */}
        <Link
          href={`/collections/${product.slug}`}
          className="absolute inset-0 z-30"
          aria-label={`مشاهده‌ی ${product.name}`}
        />

        {/* photo */}
        <div className="relative z-10 h-72 overflow-hidden sm:h-80">
          <Image
            src={`/images/products/${product.slug}.png`}
            alt={`ساعت مچی ${product.name}`}
            fill
            sizes="(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 30vw"
            className="object-cover object-center transition-transform duration-[1200ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.07]"
          />
          <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_top,color-mix(in_oklab,var(--card)_82%,transparent),transparent_46%)]" />
          <div
            className="pointer-events-none absolute inset-0 opacity-0 mix-blend-screen transition-opacity duration-700 group-hover:opacity-100"
            style={{
              background: `radial-gradient(60% 50% at 50% 0%, ${product.palette.accent}26, transparent 70%)`,
            }}
          />

          {/* badges */}
          <div className="absolute right-4 top-4 flex flex-col items-start gap-1.5">
            <Badge variant="glass" className="backdrop-blur-md">
              {product.collection}
            </Badge>
            {product.limited && (
              <Badge className="border-transparent bg-foreground text-background">
                <Diamond className="size-2.5" />
                نسخه محدود
              </Badge>
            )}
          </div>

          {/* actions */}
          <div className="absolute left-4 top-4 z-40 flex flex-col items-center gap-2">
            <WishlistButton slug={product.slug} name={product.name} />
            <QuickView product={product} />
          </div>

          {/* hovered action pill */}
          <MotionSpan
            initial={false}
            whileHover={{ y: 0, opacity: 1 }}
            className="pointer-events-none absolute bottom-3 left-1/2 flex -translate-x-1/2 translate-y-2 items-center gap-1.5 rounded-lg border border-border bg-background/80 px-3 py-1.5 text-[11px] text-foreground/90 opacity-0 backdrop-blur-md transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100"
          >
            مشاهده‌ی جزئیات
            <ArrowUpLeft className="size-3" />
          </MotionSpan>
        </div>

        {/* details */}
        <div className="relative z-10 mt-auto flex flex-col gap-3 border-t border-border/70 bg-linear-to-b from-transparent to-card/70 px-5 pb-5 pt-4">
          <div className="flex items-start justify-between gap-3">
            <div>
              <h3 className="text-[15px] font-semibold tracking-tight">{product.name}</h3>
              <p className="mt-1 line-clamp-1 text-[12px] text-muted-foreground">
                {product.tagline}
              </p>
            </div>
            <span className="mt-0.5 shrink-0 font-latin text-[11px] tracking-[0.18em] text-muted-foreground">
              {product.ref}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-1.5 text-[11.5px] text-muted-foreground">
            <span className="inline-flex items-center gap-1 rounded-lg border border-border/80 px-2 py-1">
              <Gauge className="size-3" />
              {product.specs.caseSize}
            </span>
            <span className="inline-flex items-center gap-1 rounded-lg border border-border/80 px-2 py-1">
              <Layers3 className="size-3" />
              {product.specs.caliber}
            </span>
            <span className="inline-flex items-center gap-1 rounded-lg border border-border/80 px-2 py-1">
              {product.specs.water}
            </span>
          </div>

          <div className="flex items-center justify-between border-t border-border/60 pt-3">
            <span className="text-[13px] font-semibold tnum">
              {formatPrice(product.price)}
              <span className="mr-1 text-[11.5px] font-normal text-muted-foreground">
                تومان
              </span>
            </span>
            <span className="relative grid size-8 place-items-center rounded-full border border-border bg-background/60 text-muted-foreground transition-all duration-300 group-hover:border-transparent group-hover:bg-[linear-gradient(100deg,var(--iris),var(--aqua))] group-hover:text-white">
              <ArrowUpLeft className="size-3.5" />
            </span>
          </div>
        </div>
      </MotionArticle>

    </Tilt>
  );
}
