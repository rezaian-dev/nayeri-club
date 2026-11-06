import Link from "next/link";
import { ArrowUpLeft, CalendarClock } from "lucide-react";
import { div as MotionDiv, p as MotionP, ul as MotionUl } from "motion/react-client";

import { HeroBackdrop } from "@/components/decor/hero-backdrop";
import { SplitWords } from "@/components/motion/primitives";
import { Button } from "@/components/ui/button";
import { HeroWatch } from "@/components/watch/hero-watch";

const specs = ["۵ سال گارانتی بین‌المللی", "ارسال بیمه‌شده به ۲۷ کشور", "اولین سرویس رایگان"];

/**
 * Home hero: a live, platinum-cased timepiece beside the headline on an Iris light field.
 * Follows the active theme: an obsidian field in dark mode, a porcelain field in light mode.
 */
export function Hero() {
  return (
    <section className="relative isolate flex min-h-[100svh] items-center overflow-hidden bg-background text-foreground">
      <HeroBackdrop />
      <div aria-hidden className="absolute inset-x-0 bottom-0 -z-10 h-40 bg-linear-to-t from-background to-transparent" />

      <div className="mx-auto grid w-full max-w-7xl items-center gap-12 px-5 pb-20 pt-32 sm:px-8 lg:grid-cols-[1fr_minmax(0,500px)] lg:gap-12 lg:pb-24">
        {/* watch: first on small screens, the left column on desktop */}
        <div className="order-first w-[min(74vw,360px)] justify-self-center md:w-[min(56vw,420px)] lg:order-last lg:w-full lg:max-w-[480px]">
          <HeroWatch />
        </div>

        <div>
          <MotionP
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-[13px] tracking-wide text-muted-foreground"
          >
            کالکشن ۱۴۰۵ · هشت قطعه‌ی برگزیده
          </MotionP>

          <h1 className="mt-6 text-[clamp(2.6rem,6.4vw,5.6rem)] font-semibold leading-[1.1] tracking-tight text-foreground">
            <SplitWords text="زمان را با دست" delay={0.15} className="block" />
            <SplitWords text="می‌سازیم، نه با ماشین." delay={0.3} className="block text-muted-foreground" />
          </h1>

          <MotionP
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.45 }}
            className="mt-8 max-w-md text-[15px] leading-8 text-foreground/75"
          >
            از ۱۳۵۲ در تهران، هر ساعتِ نیری از ۱۱۸ قطعه ساخته می‌شود؛ قاب‌ها دست‌پرداخت، حرکت‌ها در شش موقعیت تنظیم
            و صفحه‌ها با لاکِ هفت‌لایه. این یک گالری است، نه یک فروشگاه.
          </MotionP>

          <MotionDiv
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.55 }}
            className="mt-10 flex flex-wrap items-center gap-3"
          >
            <Button asChild size="lg" variant="solid" className="group">
              <Link href="/collections">
                دیدن مجموعه
                <ArrowUpLeft className="transition-transform duration-300 group-hover:-translate-x-1 group-hover:-translate-y-1" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="glass">
              <Link href="/contact">
                <CalendarClock className="size-4" />
                رزرو بازدید گالری
              </Link>
            </Button>
          </MotionDiv>

          <MotionUl
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.8 }}
            className="glass mt-12 flex flex-wrap gap-x-8 gap-y-3 rounded-2xl px-6 py-4 text-[12.5px] text-foreground/85"
          >
            {specs.map((spec) => (
              <li key={spec}>{spec}</li>
            ))}
          </MotionUl>
        </div>
      </div>
    </section>
  );
}
