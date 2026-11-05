import Link from "next/link";
import Image from "next/image";
import { div as MotionDiv, span as MotionSpan } from "motion/react-client";
import { ArrowUpLeft, MapPin, Phone } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Magnetic, Reveal, SplitWords } from "@/components/motion/primitives";

export function CtaBand() {

  return (
    <section className="relative mx-auto max-w-6xl px-5 py-16 sm:px-8 lg:py-24">
      <Reveal>
        <div className="relative overflow-hidden rounded-[36px] border border-border">
          <Image
            src="/images/wrist.jpg"
            alt="ساعت مچی مکانیکی نیر‌ی روی مچ، با کت‌وشلوار"
            width={1600}
            height={900}
            className="absolute inset-0 size-full object-cover object-center opacity-45"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-[linear-gradient(100deg,color-mix(in_oklab,var(--background)_92%,transparent),color-mix(in_oklab,var(--background)_55%,transparent))]" />
          <div className="pointer-events-none absolute -left-16 -top-16 size-64 rounded-full bg-iris/30 blur-[80px]" />
          <div className="pointer-events-none absolute -bottom-24 right-0 size-72 rounded-full bg-aqua/20 blur-[90px]" />
          <div className="pointer-events-none absolute inset-0 grid-lines opacity-30" />

          <div className="relative flex flex-col gap-8 p-7 sm:p-12 lg:flex-row lg:items-center lg:justify-between lg:p-14">
            <div className="max-w-xl">
              <MotionSpan
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="inline-flex items-center gap-2 rounded-lg border border-border/70 bg-background/40 px-3 py-1.5 text-[11.5px] text-foreground/80 backdrop-blur-md"
              >
                <span className="size-1.5 animate-pulse rounded-full bg-emerald-400" />
                وقتِ مشاوره‌ی اختصاصی — بدون هزینه
              </MotionSpan>

              <h2 className="mt-5 text-3xl font-semibold leading-[1.3] tracking-tight sm:text-[2.7rem]">
                <SplitWords text="یک ساعت،" />{" "}
                <SplitWords text="یک قرار" />
              </h2>
              <p className="mt-4 max-w-md text-[13px] leading-8 text-muted-foreground">
                در یک جلسه‌ی یک‌ساعته در گالری فرشته، مجموعه را روی مچ امتحان کنید،
                حرکت‌ها را با ذره‌بین ببینید و ساعتِ مناسبِ خودتان را پیدا کنید.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <Magnetic strength={0.2}>
                  <Button asChild size="lg" variant="solid" className="group">
                    <Link href="/contact">
                      رزرو وقتِ بازدید
                      <ArrowUpLeft className="transition-transform duration-300 group-hover:-translate-x-1 group-hover:-translate-y-1" />
                    </Link>
                  </Button>
                </Magnetic>
                <Button asChild size="lg" variant="glass">
                  <a href="tel:+982122600000">
                    <Phone className="size-4 text-iris" />
                    <span dir="ltr" className="tnum">
                      ۰۲۱ ۲۲۶۰ ۰۰۰۰
                    </span>
                  </a>
                </Button>
              </div>
            </div>

            <MotionDiv
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
              className="relative shrink-0 self-stretch rounded-3xl border border-border/70 bg-card/50 p-5 backdrop-blur-xl lg:w-64"
            >
              <div className="flex items-center gap-2 text-[11.5px] text-muted-foreground">
                <MapPin className="size-3.5 text-iris" />
                گالری تهران
              </div>
              <p className="mt-3 text-[13px] font-medium leading-6">
                خیابان فرشته، پلاک ۲۴
                <br />
                طبقه‌ی همکف
              </p>
              <div className="mt-4 space-y-2 border-t border-border/60 pt-4 text-[11.5px] text-muted-foreground">
                <p className="flex items-center justify-between">
                  <span>شنبه — پنجشنبه</span>
                  <span className="tnum text-foreground/80">۱۱:۰۰ — ۲۰:۰۰</span>
                </p>
                <p className="flex items-center justify-between">
                  <span>جمعه</span>
                  <span className="text-foreground/80">با وقتِ قبلی</span>
                </p>
              </div>
            </MotionDiv>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
