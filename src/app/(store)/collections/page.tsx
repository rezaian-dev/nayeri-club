import type { Metadata } from "next";
import { Breadcrumb } from "@/components/layout/breadcrumb";
import { Gem, ShieldCheck, Sparkles } from "lucide-react";

import { CollectionsExplorer } from "@/components/product/collections-explorer";
import { CtaBand } from "@/components/sections/cta-band";
import { Badge } from "@/components/ui/badge";
import { Reveal, SplitWords } from "@/components/motion/primitives";
import { products } from "@/lib/data/content";
import { toFa } from "@/lib/utils";

export const metadata: Metadata = {
  alternates: { canonical: "/collections" },
  title: "مجموعه‌ی ساعت‌ها",
  description:
    "هشت قطعه‌ی برگزیده‌ی گالری نیر‌ی: از هریتیج ۱۹۷۴ تا آبسیدین کرونو. جست‌وجو، فیلتر و مقایسه‌ی مشخصات کامل.",
};

export default function CollectionsPage() {
  return (
    <>
      <section className="relative mx-auto max-w-6xl px-5 pb-10 pt-28 sm:px-8 sm:pt-32 lg:pt-36">
        <Breadcrumb items={[{ label: "مجموعه‌ها" }]} className="mb-8" />
        <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-72 bg-[radial-gradient(60%_100%_at_50%_0%,color-mix(in_oklab,var(--iris)_16%,transparent),transparent)]" />

        <Reveal>
          <Badge variant="accent" className="gap-2">
            <Sparkles className="size-3" />
            مجموعه‌ی ۱۴۰۵ — {toFa(products.length)} قطعه
          </Badge>
        </Reveal>

        <h1 className="mt-5 max-w-2xl text-[2.3rem] font-semibold leading-[1.28] tracking-tight sm:text-5xl">
          <SplitWords text="هشت قطعه،" />{" "}
          <SplitWords text="هشت روایت" />{" "}
          <SplitWords text="از زمان" />
        </h1>

        <Reveal delay={0.2}>
          <p className="mt-5 max-w-xl text-[13.5px] leading-8 text-muted-foreground">
            هر قطعه در تیراژ محدود و با شناسنامه‌ی اختصاصی ساخته می‌شود. می‌توانید بر
            اساس سبک، جنس قاب یا قیمت فیلتر کنید؛ اگر مطمئن نیستید، مشاوره‌ی گالری
            بهترین نقطه‌ی شروع است.
          </p>
        </Reveal>

        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2.5 text-[11.5px] text-muted-foreground">
          {[
            { Icon: ShieldCheck, label: "۵ سال گارانتی بین‌المللی" },
            { Icon: Gem, label: "قطعاتِ محدود و شماره‌دار" },
            { Icon: Sparkles, label: "امکان تحویل حضوری در گالری" },
          ].map(({ Icon, label }) => (
            <span key={label} className="inline-flex items-center gap-1.5">
              <Icon className="size-3.5 text-iris/90" />
              {label}
            </span>
          ))}
        </div>
      </section>

      <CollectionsExplorer />
      <CtaBand />
    </>
  );
}
