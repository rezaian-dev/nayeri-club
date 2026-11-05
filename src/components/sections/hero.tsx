import Link from "next/link";
import {
  ArrowUpLeft,
  CalendarClock,
  ChevronDown,
  CircleCheck,
  Gauge,
  Hand,
  ShieldCheck,
  Truck,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { HeroWatch } from "@/components/watch/hero-watch";
import { Magnetic, SplitWords } from "@/components/motion/primitives";
import { ScrollDrift } from "@/components/motion/scroll-drift";
import { div as MotionDiv, p as MotionP, span as MotionSpan, ul as MotionUl } from "motion/react-client";

export function Hero() {
  return (
    <section
      className="relative overflow-hidden pb-14 pt-24 sm:pt-28 lg:pb-20 lg:pt-32"
    >
      {/* decorative orbit rings */}
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/2 -z-10 hidden size-[44rem] -translate-x-1/2 -translate-y-1/2 opacity-70 lg:block"
      >
        <div className="absolute inset-0 rounded-full border border-border/45" />
        <div className="absolute inset-16 rounded-full border border-border/30" />
        <div className="absolute inset-32 rounded-full border border-border/20" />
        <div className="absolute inset-0 animate-spin-slow rounded-full border border-dashed border-iris/20" />
        <div className="absolute left-1/2 top-0 size-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-aqua shadow-[0_0_16px_3px_var(--aqua)]" />
      </div>

      <div className="mx-auto grid max-w-6xl items-center gap-x-10 gap-y-9 px-5 sm:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-y-6">
        {/* ---------- headline ---------- */}
        <ScrollDrift y={[0, 50]}
          className="relative z-10 lg:col-start-1 lg:row-start-1 lg:self-end"
        >
          <MotionDiv
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            <Badge variant="accent" className="gap-2 px-3.5 py-1.5 text-[11.5px]">
              <span className="relative flex size-1.5">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-aqua/70" />
                <span className="relative inline-flex size-1.5 rounded-full bg-aqua" />
              </span>
              کالکشن ۱۴۰۵ — هشت قطعه‌ی برگزیده
            </Badge>
          </MotionDiv>

          <h1 className="mt-5 text-[2.35rem] font-semibold leading-[1.3] tracking-tight sm:text-[3.2rem] lg:text-[3.9rem]">
            <SplitWords text="زمان را" delay={0.15} className="block" />
            <SplitWords
              text="با دست می‌سازیم"
              delay={0.28}
              className="block"
              shift={54}
            />
            <SplitWords
              text="نه با ماشین."
              delay={0.42}
              className="block text-muted-foreground"
            />
          </h1>
        </ScrollDrift>

        {/* ---------- watch ---------- */}
        <ScrollDrift
          y={[0, 120]}
          scale={[1, 0.92]}
          className="relative z-0 mx-auto w-full max-w-[17.5rem] sm:max-w-[24rem] lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:-mr-4 lg:max-w-[31rem] xl:-mr-10"
        >
          <MotionDiv
            initial={{ opacity: 0, scale: 0.9, filter: "blur(16px)" }}
            animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
            transition={{ duration: 1.2, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          >
          {/* stage light */}
          <div className="pointer-events-none absolute inset-x-4 -top-6 bottom-2 -z-10 rounded-[50%] bg-[radial-gradient(50%_50%_at_50%_35%,color-mix(in_oklab,var(--iris)_30%,transparent),transparent_70%)] blur-2xl" />
          <div className="pointer-events-none absolute inset-x-10 bottom-2 -z-10 h-10 rounded-full bg-black/40 blur-2xl dark:bg-black/60" />

          <MotionDiv
            animate={{ y: [0, -12, 0], rotate: [-6, -4.8, -6] }}
            transition={{ duration: 11, repeat: Infinity, ease: "easeInOut" }}
            className="relative"
          >
            <HeroWatch className="h-auto w-full drop-shadow-[0_44px_50px_rgba(0,0,0,0.5)]" />

          </MotionDiv>

          {/* floating: provenance */}
          <MotionDiv
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.9 }}
            className="absolute -right-1 top-2 flex max-w-[15rem] items-start gap-3 rounded-2xl border border-border bg-card px-3.5 py-3 shadow-xs sm:-right-6 sm:top-6"
          >
            <span className="grid size-8 shrink-0 place-items-center rounded-xl bg-iris/10">
              <Hand className="size-4 text-iris" />
            </span>
            <div className="leading-tight">
              <p className="text-[11.5px] font-semibold">ساخته‌شده در تهران از ۱۳۵۲</p>
              <p className="mt-1 text-[11px] leading-5 text-muted-foreground">
                هر قطعه، ۱۱۸ مرحله‌ی دست‌ساز
              </p>
            </div>
          </MotionDiv>

          {/* floating: regulation */}
          <MotionDiv
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 1.05 }}
            className="absolute -left-2 bottom-4 flex max-w-[15rem] items-start gap-3 rounded-2xl border border-border bg-card px-3.5 py-3 shadow-xs sm:-left-8 sm:bottom-10"
          >
            <span className="grid size-8 shrink-0 place-items-center rounded-xl bg-aqua/10">
              <Gauge className="size-4 text-aqua" />
            </span>
            <div className="leading-tight">
              <p className="text-[11.5px] font-semibold">دقت روزانه‌ی ±۲ ثانیه</p>
              <div className="mt-1.5 flex items-center gap-2">
                <div className="flex items-center gap-1" aria-hidden>
                  {Array.from({ length: 6 }, (_, i) => (
                    <span
                      key={i}
                      className={
                        i === 2
                          ? "size-1.5 rounded-full bg-aqua shadow-[0_0_8px_1px_var(--aqua)]"
                          : "size-1.5 rounded-full bg-foreground/20"
                      }
                    />
                  ))}
                </div>
                <span className="text-[11px] text-muted-foreground">تنظیم در شش موقعیت</span>
              </div>
            </div>
          </MotionDiv>
          </MotionDiv>
        </ScrollDrift>

        {/* ---------- copy + ctas ---------- */}
        <ScrollDrift y={[0, 50]}
          className="relative z-10 lg:col-start-1 lg:row-start-2 lg:self-start"
        >
          <MotionP
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="max-w-md text-[13.5px] leading-8 text-foreground/85 sm:text-[14.5px]"
          >
            از ۱۳۵۲ در تهران، هر ساعتِ نیر‌ی از ۱۱۸ قطعه ساخته می‌شود؛ قاب‌ها
            دست‌پرداخت، حرکت‌ها تنظیم‌شده در شش موقعیت و صفحه‌ها با لاکِ هفت‌لایه. این
            یک گالری است، نه یک فروشگاه.
          </MotionP>

          <MotionDiv
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.62 }}
            className="mt-7 flex flex-wrap items-center gap-3"
          >
            <Magnetic strength={0.22}>
              <Button asChild size="lg" variant="solid" className="group">
                <Link href="/collections">
                  دیدن مجموعه
                  <ArrowUpLeft className="transition-transform duration-300 group-hover:-translate-x-1 group-hover:-translate-y-1" />
                </Link>
              </Button>
            </Magnetic>
            <Button asChild size="lg" variant="glass">
              <Link href="/contact">
                <CalendarClock className="size-4 text-iris" />
                رزرو بازدید گالری
              </Link>
            </Button>
          </MotionDiv>

          {/* 🛡️ trust strip: a readable glass bar with dividers, stacked on phones */}
          <MotionUl
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.8 }}
            className="glass mt-8 grid max-w-xl grid-cols-1 divide-y divide-border/70 overflow-hidden rounded-xl border border-border/80 sm:grid-cols-3 sm:divide-x sm:divide-y-0 lg:mt-7"
          >
            {[
              { Icon: ShieldCheck, label: "۵ سال گارانتی بین‌المللی" },
              { Icon: Truck, label: "ارسال بیمه‌شده به ۲۷ کشور" },
              { Icon: CircleCheck, label: "اولین سرویس رایگان" },
            ].map(({ Icon, label }) => (
              <li key={label} className="flex items-center gap-3 px-4 py-3.5">
                <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-iris/12 text-iris">
                  <Icon className="size-4" aria-hidden />
                </span>
                <span className="text-[12.5px] font-medium leading-5 text-foreground">{label}</span>
              </li>
            ))}
          </MotionUl>
        </ScrollDrift>
      </div>

      {/* scroll cue */}
      <MotionDiv
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4 }}
        className="mt-10 hidden justify-center lg:flex"
      >
        <div className="flex flex-col items-center gap-1.5 text-[11px] tracking-wide text-muted-foreground">
          <span>بچرخانید تا پایین</span>
          <MotionSpan
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          >
            <ChevronDown className="size-4" />
          </MotionSpan>
        </div>
      </MotionDiv>
    </section>
  );
}
