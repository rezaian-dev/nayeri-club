import Image from "next/image";
import Link from "next/link";
import { ArrowUpLeft, CalendarClock } from "lucide-react";

import { Button } from "@/components/ui/button";
import { SplitWords } from "@/components/motion/primitives";
import { div as MotionDiv, p as MotionP, ul as MotionUl } from "motion/react-client";

const specs = ["۵ سال گارانتی بین‌المللی", "ارسال بیمه‌شده به ۲۷ کشور", "اولین سرویس رایگان"];

/** Home hero: a typographic statement, one real photograph and two actions. */
export function Hero() {
  return (
    <section className="relative pb-20 pt-32 sm:pt-36 lg:pb-28 lg:pt-44">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <MotionP
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.05 }}
          className="text-[13px] text-muted-foreground"
        >
          کالکشن ۱۴۰۵ · هشت قطعه‌ی برگزیده
        </MotionP>

        <h1 className="mt-6 text-[clamp(2.75rem,8.2vw,7.75rem)] font-semibold leading-[1.08] tracking-tight">
          <SplitWords text="زمان را با دست" delay={0.12} className="block" />
          <SplitWords text="می‌سازیم، نه با ماشین." delay={0.3} className="block text-muted-foreground" />
        </h1>

        <div className="mt-14 grid gap-12 border-t border-border pt-10 lg:grid-cols-12 lg:gap-x-10">
          <div className="lg:col-span-4 lg:flex lg:flex-col lg:justify-between">
            <MotionP
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.45 }}
              className="max-w-sm text-[15px] leading-8 text-foreground/85"
            >
              از ۱۳۵۲ در تهران، هر ساعتِ نیری از ۱۱۸ قطعه ساخته می‌شود؛ قاب‌ها دست‌پرداخت، حرکت‌ها در شش موقعیت تنظیم
              و صفحه‌ها با لاکِ هفت‌لایه. این یک گالری است، نه یک فروشگاه.
            </MotionP>

            <MotionDiv
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.55 }}
              className="mt-8 flex flex-wrap items-center gap-3"
            >
              <Button asChild size="lg" variant="solid" className="group">
                <Link href="/collections">
                  دیدن مجموعه
                  <ArrowUpLeft className="transition-transform duration-300 group-hover:-translate-x-1 group-hover:-translate-y-1" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link href="/contact">
                  <CalendarClock className="size-4" />
                  رزرو بازدید گالری
                </Link>
              </Button>
            </MotionDiv>

            <MotionUl
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.7 }}
              className="mt-10 divide-y divide-border text-[13px] text-muted-foreground lg:mt-12"
            >
              {specs.map((spec) => (
                <li key={spec} className="py-3">
                  {spec}
                </li>
              ))}
            </MotionUl>
          </div>

          <MotionDiv
            initial={{ opacity: 0, scale: 1.03 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.4, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="relative overflow-hidden rounded-2xl border border-border lg:col-span-8"
          >
            <Image
              src="/images/wrist.jpg"
              alt="ساعت نیری روی مچ، با صفحه‌ی آبی و عقربه‌های پلاتینی"
              width={1536}
              height={1024}
              priority
              sizes="(max-width: 1024px) 100vw, 66vw"
              className="aspect-[4/3] w-full object-cover lg:aspect-[16/11]"
            />
          </MotionDiv>
        </div>
      </div>
    </section>
  );
}
