import Image from "next/image";
import Link from "next/link";
import { div as MotionDiv } from "motion/react-client";
import { ArrowUpLeft, BadgeCheck, Hammer, Timer, Wrench } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Reveal, SplitWords, Parallax } from "@/components/motion/primitives";
import { SectionBand, SectionHeading } from "@/components/sections/section-heading";

const steps = [
  {
    Icon: Hammer,
    title: "ساختِ قاب",
    text: "تراش، پرداختِ چهارمرحله‌ای و مونتاژ دستی در کارگاه تهران.",
  },
  {
    Icon: Wrench,
    title: "تنظیمِ حرکت",
    text: "هر کالیبر ۳۸ ساعت روی زمان‌سنج، در شش موقعیت تنظیم می‌شود.",
  },
  {
    Icon: Timer,
    title: "تستِ نهایی",
    text: "۳۰ روز کارکرد پیوسته پیش از تحویل؛ هیچ استثنایی وجود ندارد.",
  },
];

export function Atelier() {
  return (
    <SectionBand id="atelier" tone="aqua" motif="engrave" side="start">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 sm:px-8 lg:grid-cols-2 lg:gap-14">
        {/* image side */}
        <Parallax amount={26} className="order-2 lg:order-1">
          <Reveal className="relative">
            <div className="group relative overflow-hidden rounded-[32px] border border-border">
              <Image
                src="/images/atelier.jpg"
                alt="کارگاه ساعت‌سازی نیر‌ی — مونتاژ دستی حرکت مکانیکی"
                width={1200}
                height={800}
                className="h-[380px] w-full object-cover transition-transform duration-[1.4s] ease-out group-hover:scale-[1.06] sm:h-[460px]"
                sizes="(max-width: 1024px) 100vw, 50vw"
                priority={false}
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background/80 via-background/10 to-transparent" />
              <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-white/10" />

              {/* floating badge */}
              <MotionDiv
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: 0.3 }}
                className="absolute bottom-4 right-4 flex items-center gap-3 rounded-2xl border border-white/15 bg-black/40 p-3 backdrop-blur-xl"
              >
                <span className="grid size-9 place-items-center rounded-xl bg-white/10">
                  <BadgeCheck className="size-4 text-aqua" />
                </span>
                <div className="leading-tight">
                  <p className="text-[11px] font-medium text-white">ساختِ تهران</p>
                  <p className="mt-1 text-[11px] text-white/60 tnum">
                    سریِ محدود NY-1405
                  </p>
                </div>
              </MotionDiv>
            </div>

            <div className="mt-4 grid grid-cols-3 gap-2.5">
              {steps.map((step, i) => (
                <MotionDiv
                  key={step.title}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.55, delay: 0.15 + i * 0.12 }}
                  whileHover={{ y: -4 }}
                  className="rounded-2xl border border-border bg-card/50 p-3 backdrop-blur-sm transition-colors hover:border-foreground/20"
                >
                  <step.Icon className="size-4 text-iris" />
                  <p className="mt-2 text-[11.5px] font-medium">{step.title}</p>
                  <p className="mt-1 hidden text-[11px] leading-5 text-muted-foreground sm:block">
                    {step.text}
                  </p>
                </MotionDiv>
              ))}
            </div>
          </Reveal>
        </Parallax>

        {/* copy side */}
        <div className="order-1 lg:order-2">
          <SectionHeading
            eyebrow="کارگاه"
            title={
              <>
                <SplitWords text="پنجاه سال" />{" "}
                <SplitWords text="وسواس،" wordClassName="text-metal" />{" "}
                <SplitWords text="روی یک میز" />
              </>
            }
            className="sm:flex-col sm:items-start"
          />
          <Reveal delay={0.2}>
            <p className="mt-5 max-w-lg text-[13.5px] leading-8 text-muted-foreground">
              کارگاه ما در تهران، جایی که استاد حسن نیر‌ی در سال ۱۳۵۲ با سه میز و یک
              ذره‌بین آغاز کرد، هنوز همان چیدمان را دارد. تنها تفاوت این است که امروز
              اتاقِ بدونِ گردوغبار و آزمایشگاهِ زمان‌سنجی هم به آن اضافه شده است.
            </p>
            <p className="mt-4 max-w-lg text-[13.5px] leading-8 text-muted-foreground">
              ما مونتاژ را به بیرون نمی‌سپاریم. هر ساعت پیش از تحویل از دستِ یک ساعت‌ساز
              می‌گذرد که نامش در شناسنامه‌ی قطعه ثبت می‌شود.
            </p>
          </Reveal>

          <Reveal delay={0.3} className="mt-7 flex flex-wrap items-center gap-3">
            <Button asChild variant="solid" className="group">
              <Link href="/about">
                داستانِ نیر‌ی
                <ArrowUpLeft className="transition-transform duration-300 group-hover:-translate-x-1 group-hover:-translate-y-1" />
              </Link>
            </Button>
            <Button asChild variant="glass">
              <Link href="/journal">یادداشت‌های کارگاه</Link>
            </Button>
          </Reveal>

          <Reveal delay={0.4}>
            <dl className="mt-9 grid grid-cols-3 gap-4 border-t border-border/70 pt-6">
              {[
                { k: "۱۱۸", v: "قطعه در هر ساعت" },
                { k: "۴۰", v: "ساعت پرداخت دستی" },
                { k: "۳۰", v: "روز تست کارکرد" },
              ].map((item) => (
                <div key={item.v}>
                  <dt className="font-latin text-xl font-light text-foreground/90 tnum">
                    {item.k}
                  </dt>
                  <dd className="mt-1 text-[11.5px] text-muted-foreground">{item.v}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </div>
    </SectionBand>
  );
}
