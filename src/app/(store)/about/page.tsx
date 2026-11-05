import type { Metadata } from "next";
import { Breadcrumb } from "@/components/layout/breadcrumb";
import Image from "next/image";
import { Compass, Fingerprint, HandHeart, Ruler, Sparkles } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Timeline } from "@/components/sections/timeline";
import { StatsBand } from "@/components/sections/stats-band";
import { CtaBand } from "@/components/sections/cta-band";
import { Parallax, Reveal, SplitWords, Stagger, StaggerItem } from "@/components/motion/primitives";

export const metadata: Metadata = {
  alternates: { canonical: "/about" },
  title: "درباره‌ی ما",
  description:
    "پنجاه سال وسواس؛ از کارگاه سه‌میزه‌ی استاد حسن نیر‌ی در بازار تهران تا گالری فرشته و شبکه‌ی جهانی نیر‌ی.",
};

const values = [
  {
    Icon: Ruler,
    title: "دقت، بدون ادعا",
    text: "تلورانس‌های ما سخت‌گیرانه‌تر از استاندارد کرونومتر است، اما هیچ‌وقت آن را روی صفحه نمی‌نویسیم.",
  },
  {
    Icon: HandHeart,
    title: "ساخته‌ی دستِ انسان",
    text: "پرداخت، مونتاژ و تنظیم نهایی را به ماشین نمی‌سپاریم. نامِ ساعت‌ساز در شناسنامه‌ی قطعه ثبت می‌شود.",
  },
  {
    Icon: Fingerprint,
    title: "هر قطعه، یک هویت",
    text: "شماره‌ی سری هر ساعت در آرشیو دیجیتال نیر‌ی ثبت و برای همیشه قابل اصالت‌سنجی است.",
  },
  {
    Icon: Compass,
    title: "نگهداری، نه مصرف",
    text: "ساعتِ خوب باید نسل بعد هم کار کند؛ به همین دلیل قطعاتِ یدکی هر کالیبر تا ۲۰ سال تأمین می‌شود.",
  },
];

const team = [
  {
    initials: "ح.ن",
    name: "حسن نیر‌ی",
    role: "بنیان‌گذار",
    note: "پنجاه سال پشتِ میزِ کارگاه؛ هنوز هم هر حرکت را خودش بازرسی می‌کند.",
  },
  {
    initials: "س.ن",
    name: "سارا نیر‌ی",
    role: "مدیر طراحی",
    note: "طراحِ صفحه‌های هفت‌لایه و مسئولِ زبانِ بصریِ مجموعه‌ی ۱۴۰۵.",
  },
  {
    initials: "م.ک",
    name: "مهدی کاشانی",
    role: "ساعت‌ساز ارشد",
    note: "۳۸ ساعت تنظیم در شش موقعیت، برای هر کالیبر — بدون استثنا.",
  },
];

export default function AboutPage() {
  return (
    <>
      {/* hero */}
      <section className="relative mx-auto max-w-6xl px-5 pb-8 pt-28 sm:px-8 sm:pt-32 lg:pt-36">
        <Breadcrumb items={[{ label: "درباره‌ی ما" }]} className="mb-8" />
        <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-80 bg-[radial-gradient(60%_100%_at_50%_0%,color-mix(in_oklab,var(--orchid)_14%,transparent),transparent)]" />

        <div className="grid gap-10 lg:grid-cols-[1.35fr_0.65fr] lg:items-end lg:gap-14">
          <div>
            <Reveal>
              <Badge variant="accent" className="gap-2">
                <Sparkles className="size-3" />
                از ۱۳۵۲ — تهران
              </Badge>
            </Reveal>
            <h1 className="mt-5 max-w-3xl text-[2.3rem] font-semibold leading-[1.26] tracking-tight sm:text-5xl lg:text-[3.4rem]">
              <SplitWords text="پنجاه سال" />{" "}
              <SplitWords text="وسواس" />{" "}
              <SplitWords text="روی یک میزِ چوبی" />
            </h1>
            <Reveal delay={0.2}>
              <p className="mt-6 max-w-xl text-[13.5px] leading-8 text-muted-foreground">
                نیر‌ی با یک کارگاهِ تعمیر ساعت در بازار تهران شروع شد. امروز هم همان
                وسواس باقی است؛ تنها تفاوت این است که قطعاتِ ما در ۲۷ کشور روی مچ
                می‌چرخند.
              </p>
            </Reveal>
          </div>

          <Reveal delay={0.3} className="lg:pb-2">
            <dl className="grid grid-cols-3 gap-3 lg:grid-cols-1 lg:gap-0 lg:divide-y lg:divide-border/70">
              {[
                { k: "۱۳۵۲", v: "سالِ تأسیس کارگاه" },
                { k: "۱۱۸", v: "قطعه در هر ساعت" },
                { k: "۲۷", v: "کشورِ نمایندگی" },
              ].map((item) => (
                <div
                  key={item.v}
                  className="rounded-2xl border border-border/70 bg-card/40 px-4 py-3 lg:rounded-none lg:border-0 lg:bg-transparent lg:px-0 lg:py-4"
                >
                  <dt className="font-latin text-xl font-light tracking-tight tnum">{item.k}</dt>
                  <dd className="mt-1 text-[11.5px] text-muted-foreground">{item.v}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </section>

      {/* editorial image */}
      <section className="mx-auto max-w-6xl px-5 py-8 sm:px-8">
        <Parallax amount={24}>
          <Reveal>
            <div className="group relative overflow-hidden rounded-[34px] border border-border">
              <Image
                src="/images/atelier.jpg"
                alt="میزِ کار ساعت‌سازی نیر‌ی"
                width={1600}
                height={900}
                className="h-[300px] w-full object-cover transition-transform duration-[1.6s] group-hover:scale-105 sm:h-[440px]"
                sizes="100vw"
                priority
              />
              <div className="absolute inset-0 bg-linear-to-t from-background/90 via-background/20 to-transparent" />
              <blockquote className="absolute bottom-5 right-5 max-w-md text-[13px] leading-8 text-foreground/90 sm:bottom-8 sm:right-8 sm:text-[15px]">
                «ساعتِ خوب، ساعتِ گران نیست؛ ساعتی است که بیست سال بعد هم بتوان
                تعمیرش کرد.»
                <footer className="mt-3 text-[11px] text-muted-foreground">
                  — حسن نیر‌ی، بنیان‌گذار
                </footer>
              </blockquote>
            </div>
          </Reveal>
        </Parallax>
      </section>

      <StatsBand />

      {/* timeline */}
      <section className="mx-auto max-w-6xl px-5 py-12 sm:px-8 lg:py-20">
        <div className="text-center">
          <Reveal>
            <span className="inline-flex items-center gap-2 text-[11px] tracking-[0.2em] text-muted-foreground">
              <span className="h-px w-6 bg-iris" />
              مسیرِ ما
              <span className="h-px w-6 bg-iris" />
            </span>
          </Reveal>
          <h2 className="mx-auto mt-4 max-w-xl text-3xl font-semibold leading-[1.35] tracking-tight sm:text-[2.5rem]">
            <SplitWords text="پنج نقطه از" />{" "}
            <SplitWords text="پنجاه سال" wordClassName="text-metal" />
          </h2>
        </div>
        <Timeline />
      </section>

      {/* values */}
      <section className="mx-auto max-w-6xl px-5 py-14 sm:px-8 lg:py-20">
        <div className="max-w-xl">
          <Reveal>
            <span className="inline-flex items-center gap-2 text-[11px] tracking-[0.2em] text-muted-foreground">
              <span className="h-px w-6 bg-aqua" />
              اصولِ کار
            </span>
          </Reveal>
          <h2 className="mt-4 text-3xl font-semibold leading-[1.35] tracking-tight sm:text-[2.4rem]">
            <SplitWords text="چهار چیزی که" />{" "}
            <SplitWords text="تغییر نمی‌کند" />
          </h2>
        </div>

        <Stagger className="mt-10 grid gap-4 sm:grid-cols-2">
          {values.map(({ Icon, title, text }) => (
            <StaggerItem key={title}>
              <div className="group relative h-full overflow-hidden rounded-[26px] border border-border bg-card/40 p-6 backdrop-blur-sm transition-all duration-500 hover:-translate-y-1 hover:border-foreground/20">
                <div className="pointer-events-none absolute -right-10 -top-10 size-32 rounded-full bg-iris/10 blur-2xl opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                <span className="grid size-11 place-items-center rounded-2xl border border-border bg-background/50 text-iris transition-transform duration-500 group-hover:scale-110">
                  <Icon className="size-5" />
                </span>
                <h3 className="mt-4 text-[15px] font-semibold">{title}</h3>
                <p className="mt-2 text-[12.5px] leading-7 text-muted-foreground">{text}</p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </section>

      {/* team */}
      <section className="mx-auto max-w-6xl px-5 py-14 sm:px-8 lg:py-20">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <h2 className="text-3xl font-semibold tracking-tight sm:text-[2.2rem]">
            <SplitWords text="دست‌هایی که" />{" "}
            <SplitWords text="می‌سازند" wordClassName="text-metal" />
          </h2>
          <p className="max-w-xs text-[12px] leading-7 text-muted-foreground">
            تیمِ کوچکِ ما عمداً کوچک مانده است؛ هر ساعت باید از دستِ یک انسانِ مشخص
            بگذرد.
          </p>
        </div>

        <Stagger className="mt-8 grid gap-4 sm:grid-cols-3">
          {team.map((member) => (
            <StaggerItem key={member.name} className="h-full">
              <div className="group relative h-full overflow-hidden rounded-[26px] border border-border bg-card/40 p-6 text-center backdrop-blur-sm transition-colors hover:border-foreground/20">
                <span className="mx-auto grid size-16 place-items-center rounded-full border border-border bg-[linear-gradient(150deg,color-mix(in_oklab,var(--iris)_26%,transparent),color-mix(in_oklab,var(--aqua)_16%,transparent))] text-[15px] font-semibold transition-transform duration-500 group-hover:scale-105">
                  {member.initials}
                </span>
                <h3 className="mt-4 text-[14px] font-semibold">{member.name}</h3>
                <p className="mt-1 text-[11px] text-iris">{member.role}</p>
                <p className="mt-3 text-[11.5px] leading-6 text-muted-foreground">
                  {member.note}
                </p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </section>

      <CtaBand />
    </>
  );
}
