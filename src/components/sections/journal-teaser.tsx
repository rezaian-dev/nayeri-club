import Image from "next/image";
import Link from "next/link";
import { ArrowUpLeft, CalendarDays, Clock3 } from "lucide-react";

import { SplitWords, Stagger, StaggerItem } from "@/components/motion/primitives";
import { SectionHeading } from "@/components/sections/section-heading";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { journal } from "@/lib/data/content";

export function JournalTeaser() {
  return (
    <section className="relative mx-auto max-w-6xl px-5 py-16 sm:px-8 lg:py-20">
      <SectionHeading
        eyebrow="ژورنال نیر‌ی"
        title={
          <>
            <SplitWords text="یادداشت‌هایی از" />{" "}
            <SplitWords text="پشتِ میزِ کار" wordClassName="text-metal" />
          </>
        }
        action={
          <Button asChild variant="outline">
            <Link href="/journal">همه‌ی نوشته‌ها</Link>
          </Button>
        }
      />

      <Stagger className="mt-10 grid gap-5 md:grid-cols-3">
        {journal.map((post, i) => (
          <StaggerItem key={post.slug}>
            <Link
              href={`/journal/${post.slug}`}
              className="group relative flex h-full flex-col overflow-hidden rounded-[26px] border border-border bg-card/40 p-6 backdrop-blur-sm transition-all duration-500 hover:-translate-y-1.5 hover:border-foreground/20 hover:shadow-[0_40px_80px_-50px_rgba(0,0,0,0.8)]"
            >
              <div className="pointer-events-none absolute inset-x-0 top-0 h-32 bg-[radial-gradient(60%_100%_at_50%_0%,color-mix(in_oklab,var(--iris)_16%,transparent),transparent)] opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
              <div className="-mx-6 -mt-6 mb-5 overflow-hidden border-b border-border/70">
                <Image
                  src={post.cover}
                  alt=""
                  width={1536}
                  height={1024}
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="aspect-[3/2] w-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-[1.04]"
                />
              </div>
              <div className="flex items-center justify-between">
                <Badge variant="glass">{post.category}</Badge>
                <span className="font-latin text-[11px] tracking-[0.25em] text-muted-foreground">
                  0{i + 1}
                </span>
              </div>

              <h3 className="mt-5 text-[16px] font-semibold leading-7 tracking-tight">
                {post.title}
              </h3>
              <p className="mt-2.5 line-clamp-3 text-[12.5px] leading-7 text-muted-foreground">
                {post.excerpt}
              </p>

              <div className="mt-auto flex items-center justify-between pt-6 text-[11.5px] text-muted-foreground">
                <span className="flex items-center gap-3">
                  <span className="flex items-center gap-1">
                    <Clock3 className="size-3" />
                    {post.reading}
                  </span>
                  <span className="flex items-center gap-1 tnum">
                    <CalendarDays className="size-3" />
                    {post.date}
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
  );
}
