import Link from "next/link";
import { ArrowUpLeft, MoveLeft } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Reveal, SplitWords } from "@/components/motion/primitives";
import { SectionHeading } from "@/components/sections/section-heading";
import { ProductCard } from "@/components/product/product-card";
import { products } from "@/lib/data/content";

export function FeaturedCollections() {
  const featured = products.filter((p) => p.featured).slice(0, 3);

  return (
    <section id="featured" className="relative mx-auto max-w-6xl px-5 py-20 sm:px-8 lg:py-28">
      <SectionHeading
        eyebrow="مجموعه‌ی برگزیده"
        title={
          <>
            <SplitWords text="سه قطعه،" />
            <SplitWords text="سه روایت از زمان" wordClassName="text-metal" />
          </>
        }
        description="هر قطعه در تیراژ محدود، با شناسنامه‌ی اختصاصی و کالیبر تنظیم‌شده در شش موقعیت ساخته می‌شود."
        action={
          <Button asChild variant="outline" className="group">
            <Link href="/collections">
              همه‌ی مجموعه
              <MoveLeft className="size-4 transition-transform duration-300 group-hover:-translate-x-1" />
            </Link>
          </Button>
        }
      />

      <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {featured.map((product, i) => (
          <ProductCard key={product.slug} product={product} index={i} />
        ))}
      </div>

      <Reveal delay={0.1} className="mt-6">
        <Link
          href="/collections"
          className="group relative flex items-center justify-between gap-4 overflow-hidden rounded-[26px] border border-border bg-card/40 px-6 py-5 backdrop-blur-sm transition-colors hover:border-foreground/20"
        >
          <div className="pointer-events-none absolute inset-0 -translate-x-full bg-[linear-gradient(100deg,transparent,color-mix(in_oklab,var(--iris)_14%,transparent),transparent)] transition-transform duration-1000 group-hover:translate-x-full" />
          <div className="relative">
            <p className="text-[13.5px] font-medium">پنج قطعه‌ی دیگر در انتظار شماست</p>
            <p className="mt-1 text-[11.5px] text-muted-foreground">
              از هریتیج ۱۹۷۴ تا آبسیدین کرونو — همه در یک گالری
            </p>
          </div>
          <span className="relative grid size-10 shrink-0 place-items-center rounded-full border border-border bg-background/50 transition-all duration-300 group-hover:bg-[linear-gradient(100deg,var(--iris),var(--aqua))] group-hover:text-white">
            <ArrowUpLeft className="size-4" />
          </span>
        </Link>
      </Reveal>
    </section>
  );
}
