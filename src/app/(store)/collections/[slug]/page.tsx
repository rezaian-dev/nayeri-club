import type { Metadata } from "next";
import { Breadcrumb } from "@/components/layout/breadcrumb";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  BadgeCheck,
  CalendarClock,
  ChevronLeft,
  Droplets,
  Gauge,
  Gem,
  Layers3,
  Ruler,
  ShieldCheck,
  Timer,
  Truck,
  Watch as WatchIcon,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { ProductShowcase } from "@/components/product/product-showcase";
import { ProductCard } from "@/components/product/product-card";
import { Reveal, SplitWords } from "@/components/motion/primitives";
import { products } from "@/lib/data/content";
import { formatPrice } from "@/lib/utils";

type Params = { slug: string };

export function generateStaticParams(): Params[] {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = products.find((p) => p.slug === slug);

  if (!product) return { title: "قطعه یافت نشد" };

  return {
    title: `${product.name} — ${product.collection}`,
    alternates: { canonical: `/collections/${product.slug}` },
    description: product.description,
    openGraph: {
      title: `${product.name} | NAYERI`,
      description: product.description,
      type: "website",
      // 🖼️ Product photo for link previews (replaces the default card on this page).
      images: [{ url: `/images/products/${product.slug}.png`, alt: product.name }],
    },
  };
}

const specIcons = [
  { key: "movement", label: "نوع حرکت", Icon: WatchIcon },
  { key: "caliber", label: "کالیبر", Icon: Layers3 },
  { key: "caseSize", label: "قطر قاب", Icon: Ruler },
  { key: "material", label: "جنس قاب", Icon: Gem },
  { key: "glass", label: "شیشه", Icon: ShieldCheck },
  { key: "water", label: "ضدآب", Icon: Droplets },
  { key: "power", label: "ذخیره‌ی انرژی", Icon: Timer },
  { key: "strap", label: "بند", Icon: Gauge },
] as const;

export default async function ProductPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const product = products.find((p) => p.slug === slug);

  if (!product) notFound();

  const related = products.filter((p) => p.slug !== product.slug).slice(0, 3);

  return (
    <div className="relative pt-24 sm:pt-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Breadcrumb items={[{ label: "مجموعه‌ها", href: "/collections" }, { label: product.name }]} />
      </div>

      <section className="mx-auto grid max-w-6xl gap-10 px-5 py-10 sm:px-8 lg:grid-cols-2 lg:gap-14 lg:py-14">
        {/* showcase */}
        <div className="lg:sticky lg:top-24 lg:self-start">
          <ProductShowcase product={product} />
        </div>

        {/* details */}
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="glass">{product.collection}</Badge>
            {product.limited && (
              <Badge className="border-transparent bg-foreground text-background">
                نسخه‌ی محدود
              </Badge>
            )}
            <span className="font-latin text-[11px] tracking-[0.22em] text-muted-foreground">
              {product.ref}
            </span>
          </div>

          <h1 className="mt-4 text-3xl font-semibold leading-tight tracking-tight sm:text-[2.7rem]">
            <SplitWords text={product.name} />
          </h1>
          <p className="mt-2 text-[13px] text-muted-foreground">{product.tagline}</p>

          <p className="mt-5 text-[13.5px] leading-8 text-foreground/80">
            {product.description}
          </p>

          <div className="mt-6 flex items-end gap-2">
            <span className="text-2xl font-semibold tnum">
              {formatPrice(product.price)}
            </span>
            <span className="pb-1 text-[11.5px] text-muted-foreground">تومان</span>
          </div>

          <div className="mt-6 flex flex-wrap gap-2.5">
            <Button asChild size="lg" variant="solid" className="group flex-1 sm:flex-none">
              <Link href="/contact">
                <CalendarClock className="size-4" />
                رزرو بازدید و خرید
              </Link>
            </Button>
            <Button asChild size="lg" variant="glass">
              <Link href="/contact">
                مشاوره‌ی تخصصی
                <ArrowLeft className="size-4" />
              </Link>
            </Button>
          </div>

          <ul className="mt-6 grid gap-2 sm:grid-cols-2">
            {product.highlights.map((highlight) => (
              <li
                key={highlight}
                className="flex items-center gap-2 rounded-2xl border border-border/70 bg-card/40 px-3.5 py-2.5 text-[11.5px] text-foreground/85"
              >
                <BadgeCheck className="size-3.5 shrink-0 text-aqua" />
                {highlight}
              </li>
            ))}
          </ul>

          <Separator className="my-7" />

          {/* specs */}
          <Reveal>
            <h2 className="text-[13px] font-semibold tracking-wide text-foreground/90">
              مشخصات فنی
            </h2>
            <dl className="mt-4 grid grid-cols-1 gap-x-8 sm:grid-cols-2">
              {specIcons.map(({ key, label, Icon }) => (
                <div
                  key={key}
                  className="flex items-center justify-between gap-3 border-b border-border/60 py-2.5"
                >
                  <dt className="flex items-center gap-2 text-[11.5px] text-muted-foreground">
                    <Icon className="size-3.5 text-iris/80" />
                    {label}
                  </dt>
                  <dd className="text-[12px] font-medium">{product.specs[key]}</dd>
                </div>
              ))}
            </dl>
          </Reveal>

          {/* accordions */}
          <Accordion type="single" collapsible className="mt-7 space-y-2.5">
            <AccordionItem value="story">
              <AccordionTrigger>داستانِ این قطعه</AccordionTrigger>
              <AccordionContent>{product.story}</AccordionContent>
            </AccordionItem>
            <AccordionItem value="shipping">
              <AccordionTrigger>ارسال و تحویل</AccordionTrigger>
              <AccordionContent>
                <span className="flex items-start gap-2">
                  <Truck className="mt-1 size-3.5 shrink-0 text-iris" />
                  ارسال بیمه‌شده به ۲۷ کشور، تحویل ۳ تا ۷ روز کاری. تحویل حضوری در
                  گالری تهران با هماهنگی قبلی و بدون هزینه انجام می‌شود.
                </span>
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="warranty">
              <AccordionTrigger>گارانتی و سرویس</AccordionTrigger>
              <AccordionContent>
                ۵ سال گارانتی بین‌المللی نیر‌ی، اولین سرویس دوره‌ای رایگان و ثبت شماره‌ی
                سری در آرشیو دیجیتال برای اصالت‌سنجی دائمی.
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
      </section>

      {/* related */}
      <section className="mx-auto max-w-6xl px-5 py-14 sm:px-8 lg:py-20">
        <div className="flex items-end justify-between">
          <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
            قطعه‌های هم‌خانواده
          </h2>
          <Link
            href="/collections"
            className="group inline-flex items-center gap-1.5 text-[12px] text-muted-foreground transition-colors hover:text-foreground"
          >
            همه‌ی مجموعه
            <ChevronLeft className="size-3.5 transition-transform group-hover:-translate-x-1" />
          </Link>
        </div>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {related.map((item, i) => (
            <ProductCard key={item.slug} product={item} index={i} />
          ))}
        </div>
      </section>
    </div>
  );
}
