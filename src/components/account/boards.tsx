"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { toast } from "sonner";
import {
  BadgeCheck,
  Bell,
  CalendarClock,
  CheckCheck,
  ChevronDown,
  Crown,
  FileText,
  Heart,
  Package,
  PenLine,
  ShieldCheck,
  Sparkles,
  Wrench,
} from "lucide-react";

import {
  accountNotifications,
  accountOrders,
  accountUser,
  clubPerks,
  warrantyCards,
  type AccountOrder,
} from "@/lib/data/account";
import { cn, formatPrice } from "@/lib/utils";
import { useWishlist } from "@/components/providers/wishlist-provider";
import { useAccountShell } from "@/components/account/account-shell";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export function Panel({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section
      className={cn(
        "relative overflow-hidden rounded-[28px] border border-border bg-card/50 p-6 backdrop-blur-md",
        className,
      )}
    >
      <div className="relative">{children}</div>
    </section>
  );
}

function PanelTitle({
  Icon,
  title,
  hint,
  action,
}: {
  Icon: typeof Bell;
  title: string;
  hint?: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3">
      <div className="flex items-center gap-2.5">
        <span className="grid size-9 place-items-center rounded-xl border border-border bg-background/50 text-iris">
          <Icon className="size-4" />
        </span>
        <div>
          <h2 className="text-[14px] font-semibold tracking-tight">{title}</h2>
          {hint && <p className="mt-0.5 text-[11.5px] text-muted-foreground">{hint}</p>}
        </div>
      </div>
      {action}
    </div>
  );
}

const statusStyles: Record<AccountOrder["status"], string> = {
  delivered: "border-aqua/40 bg-aqua/10 text-aqua",
  processing: "border-iris/40 bg-iris/10 text-iris",
  service: "border-orchid/40 bg-orchid/10 text-orchid",
};

/* ------------------------------ overview ------------------------------ */

export function OverviewBoard() {
  const wishlist = useWishlist();
  const activeOrders = accountOrders.filter((o) => o.status !== "delivered").length;
  const warrantyMonths = warrantyCards.reduce((sum, w) => sum + w.monthsLeft, 0);

  const stats = [
    { Icon: Package, label: "سفارش فعال", value: activeOrders.toLocaleString("fa-IR"), tint: "var(--iris)", id: undefined },
    { Icon: Heart, label: "علاقه‌مندی", value: wishlist.count.toLocaleString("fa-IR"), tint: "var(--orchid)", id: undefined },
    { Icon: Crown, label: "امتیاز کلاب", value: formatPrice(accountUser.points), tint: "var(--aqua)", id: "club-wallet" },
    { Icon: ShieldCheck, label: "ماه گارانتی باقی‌مانده", value: warrantyMonths.toLocaleString("fa-IR"), tint: "var(--aqua)", id: undefined },
  ];

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {stats.map((s, i) => (
          <motion.div
            key={s.label}
            id={s.id}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: i * 0.07, ease: [0.22, 1, 0.36, 1] }}
            className={cn(
              "relative overflow-hidden rounded-[24px] border border-border bg-card/50 p-4 backdrop-blur-md",
              s.id && "scroll-mt-28",
            )}
          >
            <div
              className="pointer-events-none absolute inset-0 opacity-60"
              style={{ background: `radial-gradient(80% 70% at 80% 0%, color-mix(in oklab, ${s.tint} 14%, transparent), transparent)` }}
            />
            <s.Icon className="size-4" style={{ color: s.tint }} />
            <p className="mt-3 text-xl font-semibold tnum">{s.value}</p>
            <p className="mt-1 text-[11.5px] text-muted-foreground">{s.label}</p>
          </motion.div>
        ))}
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
        <Panel>
          <PanelTitle
            Icon={Package}
            title="سفارش‌های اخیر"
            hint="آخرین رویدادهای سفارش‌های شما"
            action={
              <Button asChild variant="ghost" size="sm" className="text-muted-foreground">
                <Link href="/account/orders">همه‌ی سفارش‌ها</Link>
              </Button>
            }
          />
          <ul className="mt-5 space-y-3">
            {accountOrders.slice(0, 2).map((order) => (
              <li
                key={order.id}
                className="flex flex-wrap items-center gap-3 rounded-2xl border border-border/70 bg-background/40 p-3.5"
              >
                <div className="flex -space-x-3 space-x-reverse">
                  {order.items.slice(0, 2).map((item) => (
                    <span
                      key={item.slug}
                      className="relative size-11 overflow-hidden rounded-xl border border-border"
                    >
                      <Image src={`/images/products/${item.slug}.png`} alt={item.name} fill sizes="44px" className="object-cover" />
                    </span>
                  ))}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-[12.5px] font-medium">
                    {order.items.map((i) => i.name).join(" + ")}
                  </p>
                  <p className="mt-0.5 text-[11.5px] text-muted-foreground">
                    <span className="font-latin tracking-wider">{order.id}</span> · {order.date}
                  </p>
                </div>
                <span className={cn("rounded-lg border px-2.5 py-1 text-[11px]", statusStyles[order.status])}>
                  {order.statusLabel}
                </span>
              </li>
            ))}
          </ul>
        </Panel>

        <div className="space-y-6">
          <Panel>
            <PanelTitle Icon={Sparkles} title="مزایای نشان پلاتین" hint="فعال روی حساب شما" />
            <ul className="mt-4 space-y-2.5">
              {clubPerks.map((perk) => (
                <li key={perk} className="flex items-center gap-2 text-[11.5px] text-foreground/85">
                  <BadgeCheck className="size-3.5 shrink-0 text-aqua" />
                  {perk}
                </li>
              ))}
            </ul>
          </Panel>
          <Panel>
            <PanelTitle Icon={CalendarClock} title="دسترسی سریع" />
            <div className="mt-4 grid gap-2.5">
              <Button asChild variant="solid" className="justify-start gap-2">
                <Link href="/contact">
                  <CalendarClock className="size-4" />
                  رزرو بازدید از گالری
                </Link>
              </Button>
              <Button asChild variant="glass" className="justify-start gap-2">
                <Link href="/account/warranty">
                  <Wrench className="size-4" />
                  درخواست سرویس دوره‌ای
                </Link>
              </Button>
              <Button asChild variant="glass" className="justify-start gap-2">
                <Link href="/collections">
                  <Heart className="size-4" />
                  مرور مجموعه‌ی ۱۴۰۵
                </Link>
              </Button>
            </div>
          </Panel>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------- orders ------------------------------- */

export function OrdersBoard() {
  const [open, setOpen] = React.useState<string | null>(accountOrders[0]?.id ?? null);

  return (
    <div className="space-y-4">
      {accountOrders.map((order, i) => {
        const expanded = open === order.id;
        return (
          <motion.div
            key={order.id}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
          >
            <Panel className={cn("p-5 transition-colors", expanded && "border-foreground/20")}>
              <button
                type="button"
                onClick={() => setOpen(expanded ? null : order.id)}
                aria-expanded={expanded}
                className="flex w-full flex-wrap items-center gap-3 text-right"
              >
                <div className="flex -space-x-3 space-x-reverse">
                  {order.items.map((item) => (
                    <span key={item.slug} className="relative size-12 overflow-hidden rounded-xl border border-border">
                      <Image src={`/images/products/${item.slug}.png`} alt={item.name} fill sizes="48px" className="object-cover" />
                    </span>
                  ))}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-[13px] font-semibold">
                    <span className="font-latin tracking-wider">{order.id}</span>
                    <span className="mx-2 text-muted-foreground">·</span>
                    {order.items.map((it) => it.name).join(" + ")}
                  </p>
                  <p className="mt-1 text-[11.5px] text-muted-foreground">{order.date} · {order.payment}</p>
                </div>
                {order.total > 0 && (
                  <span className="text-[12.5px] font-semibold tnum">
                    {formatPrice(order.total)}
                    <span className="mr-1 text-[11px] font-normal text-muted-foreground">تومان</span>
                  </span>
                )}
                <span className={cn("rounded-lg border px-2.5 py-1 text-[11px]", statusStyles[order.status])}>
                  {order.statusLabel}
                </span>
                <ChevronDown
                  className={cn("size-4 text-muted-foreground transition-transform duration-300", expanded && "rotate-180")}
                />
              </button>

              {expanded && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <div className="mt-5 grid gap-5 border-t border-border/60 pt-5 lg:grid-cols-[1.1fr_0.9fr]">
                    {/* timeline */}
                    <ol className="space-y-0">
                      {order.steps.map((step, si) => (
                        <li key={step.label} className="relative flex gap-3 pb-4 last:pb-0">
                          {si < order.steps.length - 1 && (
                            <span
                              className={cn(
                                "absolute right-[7px] top-5 h-full w-px",
                                step.done ? "bg-aqua/50" : "bg-border/60",
                              )}
                            />
                          )}
                          <span
                            className={cn(
                              "relative mt-1 size-[15px] shrink-0 rounded-full border-2",
                              step.done
                                ? "border-aqua bg-aqua/30"
                                : "border-border bg-background",
                            )}
                          />
                          <div className="flex min-w-0 flex-1 items-baseline justify-between gap-2">
                            <span className={cn("text-[11.5px]", step.done ? "text-foreground/85" : "text-muted-foreground")}>
                              {step.label}
                            </span>
                            <span className="shrink-0 text-[11px] text-muted-foreground tnum">{step.date}</span>
                          </div>
                        </li>
                      ))}
                    </ol>
                    <div className="space-y-3">
                      <div className="rounded-2xl border border-border/70 bg-background/40 p-3.5">
                        <p className="text-[11px] text-muted-foreground">وضعیت جاری</p>
                        <p className="mt-1 text-[11.5px] leading-6 text-foreground/85">{order.tracking}</p>
                      </div>
                      <ul className="space-y-2">
                        {order.items.map((item) => (
                          <li key={item.slug} className="flex items-center justify-between gap-2 text-[11px]">
                            <Link
                              href={`/collections/${item.slug}`}
                              className="text-foreground/80 underline-offset-4 hover:text-foreground hover:underline"
                            >
                              {item.name}
                            </Link>
                            <span className="text-muted-foreground tnum">
                              {item.price > 0 ? formatPrice(item.price) : "پوشش گارانتی"}
                            </span>
                          </li>
                        ))}
                      </ul>
                      <Button
                        variant="glass"
                        size="sm"
                        className="w-full gap-2"
                        onClick={() => toast.success("فاکتور نمایشی آماده شد", { description: "در نسخه‌ی واقعی، PDF مهرشده دانلود می‌شود." })}
                      >
                        <FileText className="size-3.5" />
                        دریافت فاکتور
                      </Button>
                    </div>
                  </div>
                </motion.div>
              )}
            </Panel>
          </motion.div>
        );
      })}
    </div>
  );
}

/* ------------------------------ warranty ------------------------------ */

export function WarrantyBoard() {
  return (
    <div className="space-y-5">
      {warrantyCards.map((card, i) => (
        <motion.div
          key={card.serial}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
        >
          <Panel className="p-5">
            <div className="flex flex-wrap items-center gap-4">
              <span className="relative size-16 shrink-0 overflow-hidden rounded-2xl border border-border">
                <Image src={`/images/products/${card.slug}.png`} alt={card.name} fill sizes="64px" className="object-cover" />
              </span>
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="text-[14px] font-semibold">{card.name}</h3>
                  <Badge variant="glass" className="font-latin tracking-wider">{card.serial}</Badge>
                </div>
                <p className="mt-1 text-[11.5px] text-muted-foreground">
                  خرید {card.purchased} · معتبر تا {card.expires}
                </p>
              </div>
              <div className="text-left">
                <p className="text-lg font-semibold tnum">
                  {card.monthsLeft.toLocaleString("fa-IR")}
                  <span className="mr-1 text-[11px] font-normal text-muted-foreground">ماه از {card.monthsTotal.toLocaleString("fa-IR")}</span>
                </p>
              </div>
            </div>

            <div className="mt-4 h-2 overflow-hidden rounded-sm bg-border/50">
              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: `${(card.monthsLeft / card.monthsTotal) * 100}%` }}
                viewport={{ once: true }}
                transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
                className="h-full rounded-xl bg-[linear-gradient(90deg,var(--aqua),var(--iris))]"
              />
            </div>

            <div className="mt-4 flex flex-wrap gap-1.5">
              {card.coverage.map((c) => (
                <span key={c} className="inline-flex items-center gap-1 rounded-lg border border-border/70 px-2.5 py-1 text-[11px] text-muted-foreground">
                  <ShieldCheck className="size-3 text-aqua" />
                  {c}
                </span>
              ))}
            </div>

            <ul className="mt-4 space-y-2.5 border-t border-border/60 pt-4">
              {card.history.map((h) => (
                <li key={h.title} className="flex gap-3">
                  <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-iris" />
                  <div>
                    <p className="text-[11.5px] font-medium">{h.title}</p>
                    <p className="mt-0.5 text-[11.5px] text-muted-foreground">{h.date}، {h.note}</p>
                  </div>
                </li>
              ))}
            </ul>

            <div className="mt-4 flex flex-wrap gap-2.5 border-t border-border/60 pt-4">
              <Button asChild variant="solid" size="sm" className="gap-2">
                <Link href="/contact">
                  <Wrench className="size-3.5" />
                  درخواست سرویس
                </Link>
              </Button>
              <Button
                variant="glass"
                size="sm"
                className="gap-2"
                onClick={() => toast.success("شناسنامه‌ی دیجیتال نمایش داده شد", { description: `${card.serial} در آرشیو اصالت نیر‌ی ثبت شده است.` })}
              >
                <ShieldCheck className="size-3.5" />
                شناسنامه‌ی اصالت
              </Button>
            </div>
          </Panel>
        </motion.div>
      ))}
    </div>
  );
}

/* ---------------------------- notifications ---------------------------- */

const kindIcons = {
  order: Package,
  service: Wrench,
  club: Crown,
  journal: PenLine,
} as const;

export function NotificationsBoard() {
  const shell = useAccountShell();
  const [filter, setFilter] = React.useState<"all" | "unread">("all");
  const list = accountNotifications.filter((n) =>
    filter === "all" ? true : !shell.readIds.includes(n.id),
  );

  return (
    <Panel>
      <PanelTitle
        Icon={Bell}
        title="اعلان‌ها"
        hint={`${shell.unread.toLocaleString("fa-IR")} خوانده‌نشده`}
        action={
          <div className="flex items-center gap-2">
            <div className="flex rounded-xl border border-border p-0.5">
              {(["all", "unread"] as const).map((f) => (
                <button
                  key={f}
                  onClick={() => setFilter(f)}
                  className={cn(
                    "rounded-lg px-3 py-1 text-[11.5px] transition-colors",
                    filter === f ? "bg-card text-foreground" : "text-muted-foreground hover:text-foreground",
                  )}
                >
                  {f === "all" ? "همه" : "خوانده‌نشده"}
                </button>
              ))}
            </div>
            <Button
              variant="ghost"
              size="sm"
              className="gap-1.5 text-muted-foreground"
              onClick={shell.markAllRead}
              disabled={shell.unread === 0}
            >
              <CheckCheck className="size-3.5" />
              خواندن همه
            </Button>
          </div>
        }
      />
      <ul className="mt-5 space-y-2.5">
        {list.length === 0 && (
          <li className="rounded-2xl border border-dashed border-border p-8 text-center text-[11.5px] text-muted-foreground">
            اعلان خوانده‌نشده‌ای ندارید.
          </li>
        )}
        {list.map((n) => {
          const Icon = kindIcons[n.kind];
          const isUnread = !shell.readIds.includes(n.id);
          return (
            <li key={n.id}>
              <button
                type="button"
                onClick={() => shell.consumeUnread(n.id)}
                className={cn(
                  "flex w-full items-start gap-3 rounded-2xl border p-4 text-right transition-all duration-300 hover:border-foreground/20",
                  isUnread ? "border-iris/30 bg-iris/[0.06]" : "border-border/60 bg-background/30",
                )}
              >
                <span className={cn("grid size-9 shrink-0 place-items-center rounded-xl border border-border", isUnread ? "text-iris" : "text-muted-foreground")}>
                  <Icon className="size-4" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="flex items-center gap-2">
                    <span className="text-[12px] font-medium">{n.title}</span>
                    {isUnread && <span className="size-1.5 shrink-0 rounded-full bg-iris" />}
                  </span>
                  <span className="mt-1 block text-[11.5px] leading-5 text-muted-foreground">{n.text}</span>
                </span>
                <span className="shrink-0 text-[11px] text-muted-foreground">{n.time}</span>
              </button>
            </li>
          );
        })}
      </ul>
    </Panel>
  );
}
