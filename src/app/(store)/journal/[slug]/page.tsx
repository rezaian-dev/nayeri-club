import type { Metadata } from "next";
import { Breadcrumb } from "@/components/layout/breadcrumb";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, CalendarDays, ChevronLeft, Clock3, PenLine } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Reveal } from "@/components/motion/primitives";
import { ArticleShare } from "@/components/journal/article-tools";
import { journal } from "@/lib/data/content";

type Params = { slug: string };

export function generateStaticParams(): Params[] {
  return journal.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = journal.find((p) => p.slug === slug);
  if (!post) return { title: "یادداشت یافت نشد" };
  return {
    title: post.title,
    alternates: { canonical: `/journal/${post.slug}` },
    description: post.excerpt,
  };
}

export default async function JournalPostPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { slug } = await params;
  const post = journal.find((p) => p.slug === slug);
  if (!post) notFound();

  const others = journal.filter((p) => p.slug !== post.slug);

  return (
    <article className="relative pt-24 sm:pt-28">
      <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-80 bg-[radial-gradient(60%_100%_at_50%_0%,color-mix(in_oklab,var(--iris)_14%,transparent),transparent)]" />

      <div className="mx-auto max-w-3xl px-5 sm:px-8">
        <Breadcrumb items={[{ label: "ژورنال", href: "/journal" }, { label: post.title }]} className="mb-8" />

        <header className="mt-7">
          <Badge variant="accent">{post.category}</Badge>
          <h1 className="mt-4 text-[1.9rem] font-semibold leading-[1.45] tracking-tight sm:text-[2.6rem]">
            {post.title}
          </h1>
          <p className="mt-4 text-[13.5px] leading-8 text-muted-foreground">{post.excerpt}</p>
          <div className="mt-5 flex flex-wrap items-center gap-4 text-[11px] text-muted-foreground">
            <span className="flex items-center gap-1.5">
              <PenLine className="size-3.5 text-iris" />
              تحریریه‌ی نیر‌ی
            </span>
            <span className="flex items-center gap-1.5 tnum">
              <CalendarDays className="size-3.5" />
              {post.date}
            </span>
            <span className="flex items-center gap-1.5">
              <Clock3 className="size-3.5" />
              {post.reading} مطالعه
            </span>
          </div>
        </header>

        {/* 🖼️ cover photo: a single large image keeps the article calm and readable */}
        <figure className="mt-8 overflow-hidden rounded-[26px] border border-border">
          <Image
            src={post.cover}
            alt=""
            width={1536}
            height={1024}
            priority
            sizes="(max-width: 768px) 100vw, 768px"
            className="aspect-[16/9] w-full object-cover"
          />
        </figure>

        <Separator className="my-8" />

        <div className="space-y-6">
          {post.body.map((paragraph, i) => (
            <Reveal key={i} delay={i * 0.05}>
              <p
                className={
                  i === 0
                    ? "text-[14px] leading-9 text-foreground/90 first-letter:float-right first-letter:ml-2 first-letter:font-latin first-letter:text-5xl first-letter:font-medium first-letter:leading-[1] first-letter:text-iris"
                    : "text-[13.5px] leading-9 text-foreground/80"
                }
              >
                {paragraph}
              </p>
            </Reveal>
          ))}

          <Reveal>
            <blockquote className="relative overflow-hidden rounded-[26px] border border-border bg-card/50 p-6 backdrop-blur-sm">
              <div className="pointer-events-none absolute -right-8 -top-8 size-28 rounded-full bg-iris/15 blur-2xl" />
              <p className="relative text-[13.5px] leading-8 text-foreground/85">
                «ساعتِ خوب چیزی است که وقتی به آن نگاه نمی‌کنید هم حضور دارد؛ مثل
                ضربانِ قلبی که فقط در سکوت می‌شنوید.»
              </p>
              <footer className="relative mt-3 text-[11px] text-muted-foreground">
                — از یادداشت‌های کارگاه
              </footer>
            </blockquote>
          </Reveal>
        </div>

        <ArticleShare title={post.title} />

        <Separator className="my-9" />

        <div className="flex flex-wrap items-center justify-between gap-4 pb-10">
          <div className="flex items-center gap-3">
            <span className="grid size-10 place-items-center rounded-full border border-border bg-[linear-gradient(150deg,color-mix(in_oklab,var(--iris)_26%,transparent),color-mix(in_oklab,var(--aqua)_16%,transparent))] text-[11px] font-semibold">
              ن
            </span>
            <div className="leading-tight">
              <p className="text-[12px] font-medium">تحریریه‌ی نیر‌ی</p>
              <p className="mt-1 text-[11.5px] text-muted-foreground">
                یادداشت‌هایی از کارگاه تهران
              </p>
            </div>
          </div>
          <Link
            href="/journal"
            className="group inline-flex items-center gap-2 rounded-xl border border-border px-4 py-2 text-[11.5px] text-muted-foreground transition-colors hover:border-foreground/25 hover:text-foreground"
          >
            همه‌ی یادداشت‌ها
            <ArrowRight className="size-3.5 transition-transform group-hover:-translate-x-1" />
          </Link>
        </div>
      </div>

      <section className="mx-auto max-w-3xl px-5 pb-20 sm:px-8">
        <h2 className="text-[15px] font-semibold">یادداشت‌های دیگر</h2>
        <div className="mt-4 grid gap-3">
          {others.map((item) => (
            <Link
              key={item.slug}
              href={`/journal/${item.slug}`}
              className="group flex items-center justify-between gap-4 rounded-2xl border border-border bg-card/40 px-5 py-4 transition-colors hover:border-foreground/20"
            >
              <div>
                <p className="text-[13px] font-medium">{item.title}</p>
                <p className="mt-1 text-[11.5px] text-muted-foreground">
                  {item.category} · {item.reading}
                </p>
              </div>
              <ChevronLeft className="size-4 shrink-0 text-muted-foreground transition-transform group-hover:-translate-x-1" />
            </Link>
          ))}
        </div>
      </section>
    </article>
  );
}
