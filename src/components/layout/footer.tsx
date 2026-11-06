import type { Route } from "next";
import Link from "next/link";
import { ArrowUp, Mail, MapPin, Phone } from "lucide-react";
import { a as MotionA } from "motion/react-client";

import { Logo } from "@/components/layout/logo";
import {
  InstagramIcon,
  RubikaIcon,
  TelegramIcon,
  WhatsAppIcon,
} from "@/components/layout/brand-icons";
import { Separator } from "@/components/ui/separator";
import { Button } from "@/components/ui/button";

const columns: { title: string; links: { label: string; href: Route }[] }[] = [
  {
    title: "گالری",
    links: [
      { label: "همه‌ی مجموعه‌ها", href: "/collections" },
      { label: "ژورنال نیر‌ی", href: "/journal" },
      { label: "درباره‌ی ما", href: "/about" },
      { label: "رزرو بازدید", href: "/contact" },
    ],
  },
  {
    title: "خدمات مالکان",
    links: [
      { label: "سرویس و نگهداری", href: "/contact" },
      { label: "ثبت گارانتی", href: "/contact" },
      { label: "اصالت‌سنجی قطعه", href: "/contact" },
      { label: "پرسش‌های متداول", href: "/about" },
    ],
  },
];

const socials = [
  { label: "اینستاگرام", href: "https://instagram.com/nayeri.watch", Icon: InstagramIcon },
  { label: "واتساپ", href: "https://wa.me/982122600000", Icon: WhatsAppIcon },
  { label: "تلگرام", href: "https://t.me/nayeri_watch", Icon: TelegramIcon },
  { label: "روبیکا", href: "https://rubika.ir/nayeriwatch", Icon: RubikaIcon },
];

export function Footer() {
  return (
    /*
     * The footer is an obsidian plate of its own: the `dark` class re-maps the
     * design tokens so it reads identically in light and dark mode, and a
     * guilloché engraving + iridescent edge make it unmistakably a different room.
     */
    <footer
      className="dark relative mt-16 isolate overflow-hidden text-foreground"
      style={{
        background:
          "radial-gradient(60% 80% at 0% 0%, rgb(139 125 255 / 0.16), transparent 62%), radial-gradient(50% 70% at 100% 100%, rgb(79 227 240 / 0.10), transparent 60%), linear-gradient(180deg, #0b0c18 0%, #06070d 100%)",
        ["--band-accent" as string]: "var(--iris)",
      }}
    >
      {/* 🎛️ engine-turned rosette: concentric guilloché rings and fine rays rising from the base */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 bg-[repeating-radial-gradient(circle_at_50%_100%,transparent_0_34px,rgb(157_144_255/0.085)_34px_35px)] [mask-image:linear-gradient(to_top,black_10%,transparent_80%)]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 bg-[repeating-conic-gradient(from_-90deg_at_50%_100%,transparent_0_3.2deg,rgb(157_144_255/0.06)_3.2deg_3.6deg)] [mask-image:radial-gradient(circle_at_50%_100%,black_0%,transparent_70%)]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-72 bg-[radial-gradient(closest-side_at_50%_100%,rgb(124_108_255/0.28),transparent)]"
      />
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-iris/70 to-transparent" />
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 opacity-[0.2]">
      </div>
      <div className="mx-auto max-w-6xl px-5 pb-28 pt-16 sm:px-8 lg:pb-10">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr_1.1fr]">
          <div>
            <Logo />
            <p className="mt-5 max-w-xs text-[13px] leading-7 text-muted-foreground">
              گالری ساعت نیر‌ی از سال ۱۳۵۲ زمان را نه به‌عنوان عدد، بلکه به‌عنوان یک
              قطعه‌ی مهندسیِ قابلِ نگهداری می‌بیند.
            </p>
            <div className="mt-6 flex items-center gap-2">
              {socials.map(({ label, href, Icon }) => (
                <MotionA
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  whileHover={{ y: -3 }}
                  whileTap={{ scale: 0.94 }}
                  className="grid size-10 shrink-0 place-items-center rounded-full border border-border bg-card/50 text-muted-foreground transition-colors hover:border-foreground/25 hover:text-foreground"
                >
                  <Icon className="size-4" />
                </MotionA>
              ))}
            </div>
          </div>

          {columns.map((col) => (
            <div key={col.title}>
              <h3 className="text-[12px] font-semibold tracking-wide text-foreground/90">
                {col.title}
              </h3>
              <ul className="mt-4 space-y-3">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="group inline-flex items-center gap-1.5 text-[13px] text-muted-foreground transition-colors hover:text-foreground"
                    >
                      <span className="h-px w-0 bg-iris transition-all duration-300 group-hover:w-3" />
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div>
            <h3 className="text-[12px] font-semibold tracking-wide text-foreground/90">
              گالری تهران
            </h3>
            <ul className="mt-4 space-y-3.5 text-[13px] text-muted-foreground">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 size-4 shrink-0 text-iris" />
                <span className="leading-6">خیابان فرشته، پلاک ۲۴، طبقه‌ی همکف</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="size-4 shrink-0 text-iris" />
                <span dir="ltr" className="tnum">
                  ۰۲۱ ۲۲۶۰ ۰۰۰۰
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="size-4 shrink-0 text-iris" />
                <span dir="ltr">hello@nayeri.watch</span>
              </li>
            </ul>
            <p className="mt-4 inline-flex items-center gap-2 rounded-lg border border-border/80 px-3 py-1.5 text-[11px] text-muted-foreground">
              <span className="size-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_1px_rgba(52,211,153,0.8)]" />
              شنبه تا پنجشنبه، ۱۱ تا ۲۰
            </p>
          </div>
        </div>

        <Separator className="my-9 opacity-70" />

        <div className="flex flex-col items-center justify-between gap-4 text-[11.5px] text-muted-foreground sm:flex-row">
          <p>© ۱۴۰۵ گالری ساعت نیر‌ی، تمام حقوق محفوظ است.</p>
          <div className="flex items-center gap-4">
            <span className="font-latin tracking-[0.32em] text-foreground/85">NAYERI</span>
            <Button asChild variant="ghost" size="icon-sm" className="rounded-xl border border-border">
              <a href="#" aria-label="بازگشت به بالا">
                <ArrowUp className="size-4" />
              </a>
            </Button>
          </div>
        </div>
      </div>
    </footer>
  );
}
