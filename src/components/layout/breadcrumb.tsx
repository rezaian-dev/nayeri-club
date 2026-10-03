import type { Route } from "next";
import Link from "next/link";
import { ChevronLeft, House } from "lucide-react";

import { cn } from "@/lib/utils";

export type Crumb = { label: string; href?: Route };

/**
 * Breadcrumb trail: a glass bar with a home mark, quiet links for the
 * ancestors and a highlighted current page. Chevrons point left because the
 * site reads right-to-left (the trail flows toward the page itself).
 */
export function Breadcrumb({ items, className }: { items: Crumb[]; className?: string }) {
  const last = items.length - 1;
  return (
    <nav aria-label="مسیر صفحه" className={cn("min-w-0", className)}>
      <ol className="inline-flex max-w-full items-center gap-0.5 overflow-x-auto rounded-2xl border border-border/70 bg-card/55 p-1 text-[12.5px] shadow-[0_10px_30px_-22px_rgba(0,0,0,0.7)] backdrop-blur-md [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        <li className="flex shrink-0">
          <Link
            href="/"
            aria-label="صفحه‌ی اصلی"
            className="grid size-7 place-items-center rounded-full text-muted-foreground transition-colors duration-200 hover:bg-foreground/5 hover:text-foreground"
          >
            <House className="size-3.5" strokeWidth={1.9} />
          </Link>
        </li>
        {items.map((item, i) => (
          <li key={`${item.label}-${i}`} className="flex min-w-0 items-center gap-0.5">
            <ChevronLeft aria-hidden className="size-3.5 shrink-0 text-muted-foreground/50" />
            {i < last && item.href ? (
              <Link
                href={item.href}
                className="max-w-[12rem] truncate rounded-xl px-2.5 py-1 text-muted-foreground transition-colors duration-200 hover:bg-foreground/5 hover:text-foreground"
              >
                {item.label}
              </Link>
            ) : (
              <span
                aria-current="page"
                className="max-w-[14rem] truncate rounded-xl bg-[linear-gradient(120deg,rgba(139,125,255,0.20),rgba(79,227,240,0.12))] px-3 py-1 font-medium text-foreground ring-1 ring-inset ring-iris/25"
              >
                {item.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
