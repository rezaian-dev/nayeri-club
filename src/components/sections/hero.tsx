import Link from "next/link";
import { ArrowUpLeft, CalendarClock } from "lucide-react";

import { Button } from "@/components/ui/button";
import { HeroWatch } from "@/components/watch/hero-watch";
import { Magnetic, SplitWords } from "@/components/motion/primitives";
import { ScrollDrift } from "@/components/motion/scroll-drift";
import { div as MotionDiv, p as MotionP, span as MotionSpan } from "motion/react-client";

const specs = ["۵ سال گارانتی بین‌المللی", "ارسال بیمه‌شده به ۲۷ کشور", "اولین سرویس رایگان"];

/** Home hero: one headline, one watch, two actions. No badges, orbit rings or floating cards. */
export function Hero() {
  return (
    <section className="relative overflow-hidden pb-16 pt-28 sm:pt-32 lg:pb-24 lg:pt-36">
      <div className="mx-auto grid max-w-6xl items-center gap-x-12 gap-y-12 px-5 sm:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-y-6">
        {/* ---------- copy ---------- */}
        <ScrollDrift y={[0, 40]} className="relative z-10 lg:col-start-1 lg:row-start-1 lg:self-end">
          <MotionP
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-[13px] text-muted-foreground"
          >
            کالکشن ۱۴۰۵ · هشت قطعه‌ی برگزیده
          </MotionP>

          <h1 className="mt-5 text-[2.4rem] font-semibold leading-[1.28] tracking-tight sm:text-[3.3rem] lg:text-[4rem]">
            <SplitWords text="زمان را" delay={0.15} className="block" />
            <SplitWords text="با دست می‌سازیم" delay={0.28} className="block" shift={54} />
            <SplitWords text="نه با ماشین." delay={0.42} className="block text-muted-foreground" />
          </h1>

          <MotionP
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="mt-7 max-w-md text-[14.5px] leading-8 text-foreground/85"
          >
            از ۱۳۵۲ در تهران، هر ساعتِ نیری از ۱۱۸ قطعه ساخته می‌شود؛ قاب‌ها دست‌پرداخت، حرکت‌ها در شش موقعیت تنظیم
            و صفحه‌ها با لاکِ هفت‌لایه. این یک گالری است، نه یک فروشگاه.
          </MotionP>

          <MotionDiv
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.62 }}
            className="mt-9 flex flex-wrap items-center gap-3"
          >
            <Magnetic strength={0.2}>
              <Button asChild size="lg" variant="solid" className="group">
                <Link href="/collections">
                  دیدن مجموعه
                  <ArrowUpLeft className="transition-transform duration-300 group-hover:-translate-x-1 group-hover:-translate-y-1" />
                </Link>
              </Button>
            </Magnetic>
            <Button asChild size="lg" variant="outline">
              <Link href="/contact">
                <CalendarClock className="size-4" />
                رزرو بازدید گالری
              </Link>
            </Button>
          </MotionDiv>

          <MotionSpan
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.8 }}
            className="mt-10 block"
          >
            <ul className="flex flex-wrap gap-x-5 gap-y-2 text-[12.5px] text-muted-foreground">
              {specs.map((spec) => (
                <li key={spec}>{spec}</li>
              ))}
            </ul>
          </MotionSpan>
        </ScrollDrift>

        {/* ---------- watch ---------- */}
        <ScrollDrift
          y={[0, 90]}
          scale={[1, 0.94]}
          className="relative z-0 mx-auto w-full max-w-[17.5rem] sm:max-w-[23rem] lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:max-w-[30rem]"
        >
          <MotionDiv
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          >
            <HeroWatch className="h-auto w-full drop-shadow-[0_40px_44px_rgba(0,0,0,0.35)]" />
          </MotionDiv>
        </ScrollDrift>
      </div>
    </section>
  );
}
