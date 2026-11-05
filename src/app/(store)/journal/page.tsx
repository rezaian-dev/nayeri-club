import type { Metadata } from "next";
import { Breadcrumb } from "@/components/layout/breadcrumb";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpLeft, BookOpen, CalendarDays, Clock3 } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Reveal, SplitWords, Stagger, StaggerItem } from "@/components/motion/primitives";
import { journal } from "@/lib/data/content";

export const metadata: Metadata = {
  alternates: { canonical: "/journal" },
  title: "ژورنال نیر‌ی",
  description:
    "یادداشت‌های کارگاه ساعت‌سازی نیر‌ی: فرهنگ زمان، ساخت صفحه، لوکسِ آرام و پشت‌صحنه‌ی ساخت ساعت‌های مکانیکی.",
};

export default function JournalPage() {
  const [featured, ...rest] = journal;

  return (
    <div className="relative pt-28 sm:pt-32 lg:pt-36">
      <section className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="pt-28 sm:pt-32 lg:pt-36">
          <Breadcrumb items={[{ label: "ژورنال" }]} className="mb-8" />
        </div>
        <Reveal>
          <Badge variant="accent" className="gap-2">
            <BookOpen className="size-3" />
            ژورنال — یادداشت‌های کارگاه
          </Badge>
        </Reveal>
        <h1 className="mt-5 max-w-2xl text-[2.3rem] font-semibold leading-[1.28] tracking-tight sm:text-5xl">
          <SplitWords text="درباره‌ی زمان" />{" "}
          <SplitWords text="و چیزهایی" />{" "}
          <SplitWords text="که می‌سازیمش" />
        </h1>
        <Reveal delay={0.18}>
          <p className="mt-5 max-w-xl text-[13.5px] leading-8 text-muted-foreground">
            اینجا از چیزهایی می‌نویسیم که پشتِ ویترین دیده نمی‌شوند: از گیومه‌کاری
            صفحه تا فلسفه‌ی لوکسِ آرام.
          </p>
        </Reveal>

        {/* featured post */}
        <Reveal delay={0.1} className="mt-10">
          <Link
            href={`/journal/${featured.slug}`}
            className="group relative grid overflow-hidden rounded-[32px] border border-border bg-card/40 backdrop-blur-sm transition-colors hover:border-foreground/20 lg:grid-cols-2"
          >
            <div className="relative min-h-[260px] overflow-hidden border-b border-border/70 lg:border-b-0 lg:border-l">
              <Image
                src={featured.cover}
                alt=""
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover transition-transform duration-[1.4s] ease-out group-hover:scale-[1.04]"
              />
              <span className="absolute bottom-5 right-5 rounded-lg bg-black/45 px-2.5 py-1 font-latin text-[11px] tracking-[0.3em] text-white backdrop-blur-md">
                JOURNAL 01
              </span>
            </div>
            <div className="flex flex-col justify-center p-7 sm:p-10">
              <div className="flex items-center gap-3 text-[11.5px] text-muted-foreground">
                <span className="rounded-lg border border-border/80 px-2.5 py-1">
                  {featured.category}
                </span>
                <span className="flex items-center gap-1 tnum">
                  <CalendarDays className="size-3" />
                  {featured.date}
                </span>
                <span className="flex items-center gap-1">
                  <Clock3 className="size-3" />
                  {featured.reading}
                </span>
              </div>
              <h2 className="mt-4 text-2xl font-semibold leading-[1.5] tracking-tight sm:text-[1.8rem]">
                {featured.title}
              </h2>
              <p className="mt-3 text-[12.5px] leading-7 text-muted-foreground">
                {featured.excerpt}
              </p>
              <span className="mt-6 inline-flex items-center gap-2 text-[12px] font-medium text-iris">
                خواندنِ یادداشت
                <ArrowUpLeft className="size-3.5 transition-transform duration-300 group-hover:-translate-x-1 group-hover:-translate-y-1" />
              </span>
            </div>
          </Link>
        </Reveal>

        {/* other posts */}
        <Stagger className="mt-6 grid gap-5 pb-8 md:grid-cols-2">
          {rest.map((post, i) => (
            <StaggerItem key={post.slug}>
              <Link
                href={`/journal/${post.slug}`}
                className="group relative flex h-full flex-col overflow-hidden rounded-[28px] border border-border bg-card/40 p-7 backdrop-blur-sm transition-all duration-500 hover:-translate-y-1 hover:border-foreground/20"
              >
                <div className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-[radial-gradient(60%_100%_at_50%_0%,color-mix(in_oklab,var(--aqua)_16%,transparent),transparent)] opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                <div className="-mx-7 -mt-7 mb-6 overflow-hidden border-b border-border/70">
                  <Image
                    src={post.cover}
                    alt=""
                    width={1536}
                    height={1024}
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="aspect-[3/2] w-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-[1.04]"
                  />
                </div>
                <div className="flex items-center justify-between">
                  <Badge variant="glass">{post.category}</Badge>
                  <span className="font-latin text-[11px] tracking-[0.3em] text-muted-foreground">
                    0{i + 2}
                  </span>
                </div>
                <h2 className="mt-5 text-[17px] font-semibold leading-8 tracking-tight">
                  {post.title}
                </h2>
                <p className="mt-2.5 line-clamp-3 text-[12.5px] leading-7 text-muted-foreground">
                  {post.excerpt}
                </p>
                <div className="mt-auto flex items-center justify-between pt-6 text-[11.5px] text-muted-foreground">
                  <span className="flex items-center gap-3">
                    <span className="flex items-center gap-1 tnum">
                      <CalendarDays className="size-3" />
                      {post.date}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock3 className="size-3" />
                      {post.reading}
                    </span>
                  </span>
                  <span className="grid size-8 place-items-center rounded-full border border-border transition-all duration-300 group-hover:border-transparent group-hover:bg-[linear-gradient(100deg,var(--iris),var(--aqua))] group-hover:text-white">
                    <ArrowUpLeft className="size-3.5" />
                  </span>
                </div>
              </Link>
            </StaggerItem>
          ))}
        </Stagger>
      </section>
    </div>
  );
}
