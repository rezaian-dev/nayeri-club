import Image from "next/image";
import Link from "next/link";
import { ArrowUpLeft, CalendarClock } from "lucide-react";

import { Button } from "@/components/ui/button";
import { SplitWords } from "@/components/motion/primitives";
import { div as MotionDiv, p as MotionP, ul as MotionUl } from "motion/react-client";

const specs = ["۵ سال گارانتی بین‌المللی", "ارسال بیمه‌شده به ۲۷ کشور", "اولین سرویس رایگان"];

/**
 * Home hero: a full-bleed photograph with a dark scrim, always rendered in the dark palette
 * so the white type stays legible in both themes.
 */
export function Hero() {
  return (
    <section className="dark relative isolate flex min-h-[92svh] items-end overflow-hidden bg-background text-foreground">
      <Image
        src="/images/wrist.jpg"
        alt="ساعت نیری روی مچ، با صفحه‌ی آبی و عقربه‌های پلاتینی"
        fill
        priority
        sizes="100vw"
        className="-z-10 object-cover object-[60%_40%]"
      />
      {/* scrim: darker where the copy sits, so the photograph stays visible on the left */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[linear-gradient(to_left,rgb(8_9_14/0.94)_0%,rgb(8_9_14/0.7)_42%,rgb(8_9_14/0.2)_100%)] lg:bg-[linear-gradient(to_left,rgb(8_9_14/0.92)_0%,rgb(8_9_14/0.55)_38%,rgb(8_9_14/0)_70%)]"
      />
      <div aria-hidden className="absolute inset-x-0 bottom-0 -z-10 h-40 bg-linear-to-t from-background to-transparent" />

      <div className="mx-auto w-full max-w-7xl px-5 pb-16 pt-40 sm:px-8 lg:pb-24">
        <MotionP
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="text-[13px] tracking-wide text-white/70"
        >
          کالکشن ۱۴۰۵ · هشت قطعه‌ی برگزیده
        </MotionP>

        <h1 className="mt-6 max-w-3xl text-[clamp(2.6rem,7.4vw,6.6rem)] font-semibold leading-[1.1] tracking-tight text-white">
          <SplitWords text="زمان را با دست" delay={0.15} className="block" />
          <SplitWords text="می‌سازیم، نه با ماشین." delay={0.3} className="block text-white/70" />
        </h1>

        <div className="mt-10 flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between lg:gap-16">
          <MotionP
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.45 }}
            className="max-w-md text-[15px] leading-8 text-white/80"
          >
            از ۱۳۵۲ در تهران، هر ساعتِ نیری از ۱۱۸ قطعه ساخته می‌شود؛ قاب‌ها دست‌پرداخت، حرکت‌ها در شش موقعیت تنظیم
            و صفحه‌ها با لاکِ هفت‌لایه. این یک گالری است، نه یک فروشگاه.
          </MotionP>

          <MotionDiv
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.55 }}
            className="flex flex-wrap items-center gap-3"
          >
            <Button asChild size="lg" variant="solid" className="group">
              <Link href="/collections">
                دیدن مجموعه
                <ArrowUpLeft className="transition-transform duration-300 group-hover:-translate-x-1 group-hover:-translate-y-1" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="border-white/25 text-white hover:bg-white/10">
              <Link href="/contact">
                <CalendarClock className="size-4" />
                رزرو بازدید گالری
              </Link>
            </Button>
          </MotionDiv>
        </div>

        <MotionUl
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.8 }}
          className="mt-12 flex flex-wrap gap-x-8 gap-y-2 border-t border-white/15 pt-6 text-[12.5px] text-white/65"
        >
          {specs.map((spec) => (
            <li key={spec}>{spec}</li>
          ))}
        </MotionUl>
      </div>
    </section>
  );
}
