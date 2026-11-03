import type { Metadata } from "next";
import { Breadcrumb } from "@/components/layout/breadcrumb";
import { Clock3, Mail, MapPin, Phone, Sparkles } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { ContactForm } from "@/components/forms/contact-form";
import { GalleryStatus } from "@/components/layout/gallery-status";
import { Reveal, SplitWords } from "@/components/motion/primitives";
import { FaqSection } from "@/components/sections/faq-section";

export const metadata: Metadata = {
  alternates: { canonical: "/contact" },
  title: "تماس و رزرو بازدید",
  description:
    "رزرو وقتِ بازدید از گالری ساعت نیر‌ی در خیابان فرشته‌ی تهران، مشاوره‌ی خرید، سرویس و پرسش‌های گارانتی.",
};

const channels = [
  {
    Icon: Phone,
    label: "تلفن گالری",
    value: "۰۲۱ ۲۲۶۰ ۰۰۰۰",
    href: "tel:+982122600000",
    note: "شنبه تا پنجشنبه، ۱۱ تا ۲۰",
  },
  {
    Icon: Mail,
    label: "ایمیل",
    value: "hello@nayeri.watch",
    href: "mailto:hello@nayeri.watch",
    note: "پاسخ در کمتر از یک روز کاری",
  },
  {
    Icon: MapPin,
    label: "نشانی",
    value: "تهران، خیابان فرشته، پلاک ۲۴",
    href: "https://maps.google.com/?q=Fereshteh+Street+Tehran",
    note: "پارکینگ اختصاصی در ساختمان",
  },
];

export default function ContactPage() {
  return (
    <>
      <section className="relative mx-auto max-w-6xl px-5 pb-10 pt-28 sm:px-8 sm:pt-32 lg:pt-36">
        <Breadcrumb items={[{ label: "تماس با ما" }]} className="mb-8" />
        <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-80 bg-[radial-gradient(60%_100%_at_50%_0%,color-mix(in_oklab,var(--aqua)_14%,transparent),transparent)]" />

        <Reveal>
          <Badge variant="accent" className="gap-2">
            <Sparkles className="size-3" />
            گالری تهران — وقتِ اختصاصی
          </Badge>
        </Reveal>

        <h1 className="mt-5 max-w-2xl text-[2.3rem] font-semibold leading-[1.28] tracking-tight sm:text-5xl">
          <SplitWords text="یک ساعت وقت" />{" "}
          <SplitWords text="برای ساعتِ شما" />
        </h1>

        <Reveal delay={0.18}>
          <p className="mt-5 max-w-xl text-[13.5px] leading-8 text-muted-foreground">
            فرم زیر را پر کنید تا کارشناسِ گالری برای هماهنگی وقتِ بازدید، مشاوره‌ی
            خرید یا سرویسِ ساعتِ فعلی‌تان با شما تماس بگیرد.
          </p>
        </Reveal>
      </section>

      <section className="mx-auto grid max-w-6xl gap-6 px-5 pb-16 sm:px-8 lg:grid-cols-[1.15fr_0.85fr] lg:gap-8">
        <Reveal>
          <ContactForm />
        </Reveal>

        <div className="space-y-4">
          <Reveal delay={0.1}>
            <GalleryStatus />
          </Reveal>

          {channels.map((channel, i) => (
            <Reveal key={channel.label} delay={0.16 + i * 0.08}>
              <a
                href={channel.href}
                target={channel.href.startsWith("http") ? "_blank" : undefined}
                rel="noreferrer"
                className="group flex items-start gap-3.5 rounded-[26px] border border-border bg-card/40 p-5 backdrop-blur-sm transition-all duration-400 hover:-translate-y-0.5 hover:border-foreground/20"
              >
                <span className="grid size-10 shrink-0 place-items-center rounded-2xl border border-border bg-background/50 text-iris transition-transform duration-400 group-hover:scale-110">
                  <channel.Icon className="size-4" />
                </span>
                <div>
                  <p className="text-[11.5px] text-muted-foreground">{channel.label}</p>
                  <p className="mt-1 text-[13px] font-medium" dir="auto">
                    {channel.value}
                  </p>
                  <p className="mt-1 text-[11.5px] text-muted-foreground">{channel.note}</p>
                </div>
              </a>
            </Reveal>
          ))}

          <Reveal delay={0.4}>
            <div className="relative overflow-hidden rounded-[26px] border border-border bg-card/40 p-5">
              <div className="pointer-events-none absolute inset-0 grid-lines opacity-40" />
              <div className="relative">
                <p className="inline-flex items-center gap-2 text-[11px] text-muted-foreground">
                  <Clock3 className="size-3.5 text-iris" />
                  ساعاتِ کاری
                </p>
                <ul className="mt-3 space-y-2 text-[11.5px]">
                  <li className="flex items-center justify-between border-b border-border/60 pb-2">
                    <span className="text-muted-foreground">شنبه — چهارشنبه</span>
                    <span className="tnum text-foreground/85">۱۱:۰۰ — ۲۰:۰۰</span>
                  </li>
                  <li className="flex items-center justify-between border-b border-border/60 pb-2">
                    <span className="text-muted-foreground">پنجشنبه</span>
                    <span className="tnum text-foreground/85">۱۱:۰۰ — ۱۸:۰۰</span>
                  </li>
                  <li className="flex items-center justify-between">
                    <span className="text-muted-foreground">جمعه</span>
                    <span className="text-foreground/85">فقط با وقتِ قبلی</span>
                  </li>
                </ul>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <FaqSection />
    </>
  );
}
