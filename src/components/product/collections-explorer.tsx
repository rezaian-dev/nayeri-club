"use client";

import * as React from "react";
import { AnimatePresence, motion } from "motion/react";
import { LayoutGrid, Search, SlidersHorizontal, X } from "lucide-react";

import { ProductCard } from "@/components/product/product-card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { collectionsChips, products } from "@/lib/data/content";
import { toFa } from "@/lib/utils";
import { cn } from "@/lib/utils";

type Category = (typeof collectionsChips)[number]["value"];
type Sort = "featured" | "price-asc" | "price-desc" | "name";

const sortLabels: Record<Sort, string> = {
  featured: "پیشنهادِ گالری",
  "price-asc": "ارزان‌ترین",
  "price-desc": "گران‌ترین",
  name: "الفبا",
};

export function CollectionsExplorer() {
  const [category, setCategory] = React.useState<Category>("all");
  const [query, setQuery] = React.useState("");
  const [sort, setSort] = React.useState<Sort>("featured");

  const filtered = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = products
      .filter((p) => (category === "all" ? true : p.category === category))
      .filter((p) =>
        q
          ? [p.name, p.collection, p.ref, p.tagline].some((field) =>
              field.toLowerCase().includes(q),
            )
          : true,
      );

    switch (sort) {
      case "price-asc":
        return [...list].sort((a, b) => a.price - b.price);
      case "price-desc":
        return [...list].sort((a, b) => b.price - a.price);
      case "name":
        return [...list].sort((a, b) => a.name.localeCompare(b.name, "fa"));
      default:
        return [...list].sort((a, b) => Number(!!b.featured) - Number(!!a.featured));
    }
  }, [category, query, sort]);

  return (
    <section className="mx-auto max-w-6xl px-5 pb-20 sm:px-8">
      {/* toolbar: search and sort on one row, categories on their own scrollable row */}
      <div className="flex flex-col gap-3 rounded-2xl border border-border/80 bg-background/75 p-3 shadow-[0_20px_50px_-40px_rgba(0,0,0,0.9)] backdrop-blur-xl sm:sticky sm:top-20 sm:z-30 sm:p-4">
        <div className="grid gap-2.5 sm:grid-cols-[minmax(0,1fr)_12rem]">
          <div className="relative min-w-0">
            <Search
              aria-hidden
              className="pointer-events-none absolute start-3.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
            />
            <Input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="جست‌وجو در مجموعه…"
              aria-label="جست‌وجو در مجموعه"
              className="h-11 ps-10 pe-10 text-[13px] [&::-webkit-search-cancel-button]:appearance-none"
            />
            <AnimatePresence>
              {query && (
                <motion.button
                  type="button"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  onClick={() => setQuery("")}
                  aria-label="پاک‌کردن جست‌وجو"
                  className="absolute end-2 top-1/2 grid size-7 -translate-y-1/2 place-items-center rounded-full bg-secondary text-muted-foreground transition-colors hover:text-foreground"
                >
                  <X className="size-3.5" />
                </motion.button>
              )}
            </AnimatePresence>
          </div>

          <Select value={sort} onValueChange={(v) => setSort(v as Sort)}>
            <SelectTrigger className="h-11 w-full text-[13px]" aria-label="ترتیب نمایش">
              <span className="flex items-center gap-2">
                <SlidersHorizontal className="size-4 text-muted-foreground" />
                <SelectValue />
              </span>
            </SelectTrigger>
            <SelectContent align="end">
              {(Object.keys(sortLabels) as Sort[]).map((key) => (
                <SelectItem key={key} value={key}>
                  {sortLabels[key]}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="hide-scrollbar -mx-1 flex gap-1.5 overflow-x-auto px-1 py-0.5">
          {collectionsChips.map((chip) => {
            const active = category === chip.value;
            return (
              <button
                key={chip.value}
                type="button"
                aria-pressed={active}
                onClick={() => setCategory(chip.value)}
                className={cn(
                  "relative inline-flex h-9 shrink-0 items-center rounded-lg px-4 text-[13px] font-medium transition-colors duration-300",
                  active ? "text-background" : "text-muted-foreground hover:bg-secondary hover:text-foreground",
                )}
              >
                {active && (
                  <motion.span
                    layoutId="chip-active"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute inset-0 -z-10 rounded-lg bg-foreground"
                  />
                )}
                {chip.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* result meta */}
      <div className="mt-6 flex items-center justify-between text-[11.5px] text-muted-foreground">
        <span className="inline-flex items-center gap-1.5">
          <LayoutGrid className="size-3.5" />
          <span className="tnum">{toFa(filtered.length)}</span> قطعه یافت شد
        </span>
        <span className="hidden sm:block">قیمت‌ها شامل مالیات بر ارزش افزوده نیستند</span>
      </div>

      {/* grid */}
      <motion.div layout className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {filtered.map((product, i) => (
            <motion.div
              key={product.slug}
              layout
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            >
              <ProductCard product={product} index={i} />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {filtered.length === 0 && (
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-10 flex flex-col items-center gap-4 rounded-[28px] border border-dashed border-border bg-card/30 px-6 py-16 text-center"
        >
          <span className="grid size-12 place-items-center rounded-2xl border border-border bg-card/60">
            <Search className="size-5 text-muted-foreground" />
          </span>
          <div>
            <p className="text-[14px] font-medium">قطعه‌ای با این مشخصات پیدا نشد</p>
            <p className="mt-1.5 text-[12px] text-muted-foreground">
              فیلترها را پاک کنید یا عبارتِ دیگری را جست‌وجو کنید.
            </p>
          </div>
          <Button
            variant="glass"
            size="sm"
            onClick={() => {
              setCategory("all");
              setQuery("");
              setSort("featured");
            }}
          >
            پاک‌کردن فیلترها
          </Button>
        </motion.div>
      )}
    </section>
  );
}
