"use client";

import * as React from "react";
import { AnimatePresence, motion } from "motion/react";
import { CircleDot, Cog, Gem, Layers } from "lucide-react";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Reveal, SplitWords } from "@/components/motion/primitives";
import { Watch } from "@/components/watch/watch";
import { products } from "@/lib/data/content";

type Chapter = {
  value: string;
  label: string;
  Icon: typeof Cog;
  title: string;
  body: string;
  bullets: string[];
  bars: { label: string; value: number; caption: string }[];
  dialStyle: "sunburst" | "skeleton" | "guilloche";
};

const chapters: Chapter[] = [
  {
    value: "movement",
    label: "حرکت",
    Icon: Cog,
    title: "کالیبر NY-24A؛ قلبِ آرام",
    body: "هر حرکت پیش از مونتاژ روی دستگاه زمان‌سنج در شش موقعیت تست می‌شود. تلورانس مجازِ ما سخت‌گیرانه‌تر از استاندارد کرونومتر است؛ چون ساعتِ خوب نباید درباره‌ی خودش توضیح بدهد.",
    bullets: [
      "۲۸٬۸۰۰ ارتعاش در ساعت (۴ هرتز)",
      "تنظیم دستی در شش موقعیت",
      "۲۴ یاقوت در مجموعه‌ی حرکت",
    ],
    bars: [
      { label: "ذخیره‌ی انرژی", value: 90, caption: "۷۲ ساعت" },
      { label: "دقت روزانه", value: 96, caption: "‎−۲ / +۴ ثانیه" },
      { label: "ساعتِ کارِ تنظیم", value: 74, caption: "۳۸ ساعت" },
    ],
    dialStyle: "skeleton",
  },
  {
    value: "dial",
    label: "صفحه",
    Icon: Layers,
    title: "هفت لایه لاک، یک سطح",
    body: "صفحه‌ی نیر‌ی ۰٫۴ میلی‌متر ضخامت دارد و بیش از چهل مرحله‌ی تولید را پشت سر می‌گذارد؛ از گیومه‌کاری روی ماشین‌های دهه‌ی شصت تا جاسازی دستیِ اندیس‌ها که هر کدام پیش از نصب وزن می‌شوند.",
    bullets: [
      "گیومه‌کاری با ماشین‌های آرشیوی",
      "اندیس‌های اعمال‌شده با دست",
      "هفت لایه لاک شفاف",
    ],
    bars: [
      { label: "لایه‌های لاک", value: 85, caption: "۷ لایه" },
      { label: "دقتِ رنگ", value: 92, caption: "ΔE < ۰٫۸" },
      { label: "مراحل تولید", value: 78, caption: "۴۲ مرحله" },
    ],
    dialStyle: "guilloche",
  },
  {
    value: "case",
    label: "قاب",
    Icon: Gem,
    title: "قابی که ۴۰ ساعت پولیش می‌خورد",
    body: "قاب‌ها با تیتانیوم درجه ۵ یا فولاد ۳۱۶L ساخته می‌شوند و سپس چهار مرحله پولیش دستی می‌گیرند؛ خطوط برushed و آینه‌ای باید در نورِ مایل دقیقاً در جای خود بنشینند.",
    bullets: [
      "تیتانیوم درجه ۵ یا فولاد ۳۱۶L",
      "چهار مرحله پرداخت دستی",
      "ضدآب تا ۳۰۰ متر",
    ],
    bars: [
      { label: "سختی سطح", value: 88, caption: "۷۲۰ HV" },
      { label: "زمان پرداخت", value: 80, caption: "۴۰ ساعت" },
      { label: "ضدآب", value: 94, caption: "تا ۳۰۰ متر" },
    ],
    dialStyle: "sunburst",
  },
];

function Bars({ bars, active }: { bars: Chapter["bars"]; active: boolean }) {
  return (
    <div className="mt-7 space-y-4">
      {bars.map((bar, i) => (
        <div key={bar.label}>
          <div className="mb-1.5 flex items-center justify-between text-[11.5px]">
            <span className="text-muted-foreground">{bar.label}</span>
            <span className="tnum text-foreground/85">{bar.caption}</span>
          </div>
          <div className="h-1.5 overflow-hidden rounded-full bg-secondary">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: active ? `${bar.value}%` : 0 }}
              transition={{ duration: 1, delay: 0.15 + i * 0.12, ease: [0.22, 1, 0.36, 1] }}
              className="h-full rounded-xl bg-[linear-gradient(90deg,var(--iris),var(--aqua))]"
            />
          </div>
        </div>
      ))}
    </div>
  );
}

export function Anatomy() {
  const [value, setValue] = React.useState("movement");
  const active = chapters.find((c) => c.value === value) ?? chapters[0];
  const palette = products[0].palette;

  return (
    <section id="anatomy" className="relative mx-auto max-w-6xl px-5 py-16 sm:px-8 lg:py-24">
      <div className="relative overflow-hidden rounded-[34px] border border-border bg-card/40 backdrop-blur-md">
        <div className="pointer-events-none absolute inset-0 dot-grid opacity-25" />
        <div className="pointer-events-none absolute -right-24 -top-24 size-72 rounded-full bg-iris/20 blur-[90px]" />
        <div className="pointer-events-none absolute -bottom-24 -left-24 size-72 rounded-full bg-aqua/15 blur-[90px]" />

        <div className="relative grid gap-10 p-6 sm:p-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-6 lg:p-14">
          {/* watch stage */}
          <div className="relative order-2 mx-auto w-full max-w-[22rem] lg:order-1">
            <div className="absolute inset-8 -z-10 rounded-full bg-iris/20 blur-3xl" />
            <AnimatePresence mode="wait">
              <motion.div
                key={active.value}
                initial={{ opacity: 0, scale: 0.94, rotate: -3, filter: "blur(10px)" }}
                animate={{ opacity: 1, scale: 1, rotate: 0, filter: "blur(0px)" }}
                exit={{ opacity: 0, scale: 0.96, rotate: 3, filter: "blur(10px)" }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              >
                <Watch
                  palette={palette}
                  dialStyle={active.dialStyle}
                  showBracelet={false}
                  className="drop-shadow-[0_30px_50px_rgba(0,0,0,0.5)]"
                />
              </motion.div>
            </AnimatePresence>

            <div className="absolute -bottom-1 right-1 flex items-center gap-2 rounded-lg border border-border bg-background/70 px-3 py-1.5 text-[11.5px] text-muted-foreground backdrop-blur-md">
              <CircleDot className="size-3 animate-pulse text-emerald-400" />
              نمایشِ زنده‌ی زمان
            </div>
          </div>

          {/* tabs + copy */}
          <div className="order-1 lg:order-2">
            <Reveal>
              <span className="inline-flex items-center gap-2.5">
                <span className="h-px w-5 bg-gradient-to-l from-aqua/70 to-transparent" />
                <span className="text-[11.5px] tracking-[0.24em] text-muted-foreground">
                  آناتومیِ یک نیر‌ی
                </span>
              </span>
              <h2 className="mt-4 text-3xl font-semibold leading-[1.35] tracking-tight sm:text-[2.4rem]">
                <SplitWords text="جزئیاتی که" />{" "}
                <SplitWords text="دیده نمی‌شوند" />
              </h2>
            </Reveal>

            <Tabs value={value} onValueChange={setValue} className="mt-7">
              <TabsList className="w-full sm:w-auto">
                {chapters.map((chapter) => (
                  <TabsTrigger key={chapter.value} value={chapter.value} className="h-11 flex-1 sm:h-9 sm:flex-none">
                    <chapter.Icon />
                    {chapter.label}
                  </TabsTrigger>
                ))}
              </TabsList>

              {chapters.map((chapter) => (
                <TabsContent key={chapter.value} value={chapter.value} className="mt-6">
                  <motion.div
                    key={`${chapter.value}-inner`}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <h3 className="text-[17px] font-semibold tracking-tight">{chapter.title}</h3>
                    <p className="mt-2.5 text-[13px] leading-7 text-muted-foreground">
                      {chapter.body}
                    </p>
                    <ul className="mt-4 flex flex-wrap gap-2">
                      {chapter.bullets.map((bullet) => (
                        <li
                          key={bullet}
                          className="rounded-lg border border-border/80 bg-card/50 px-3 py-1.5 text-[11px] text-foreground/80"
                        >
                          {bullet}
                        </li>
                      ))}
                    </ul>
                    <Bars bars={chapter.bars} active={value === chapter.value} />
                  </motion.div>
                </TabsContent>
              ))}
            </Tabs>
          </div>
        </div>
      </div>
    </section>
  );
}
