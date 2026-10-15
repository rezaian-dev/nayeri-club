"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { Bell, Heart, LayoutDashboard, LogOut, Package, ShieldCheck, Sparkles, UserRound } from "lucide-react";

import { authClient } from "@/lib/auth-client";
import { accountUser } from "@/lib/data/account";
import { cn, formatPrice } from "@/lib/utils";
import { Breadcrumb, type Crumb } from "@/components/layout/breadcrumb";
import { useWishlist } from "@/components/providers/wishlist-provider";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

/** The signed-in user as passed from the server layout (serializable subset). */
export type ShellUser = {
  name: string;
  email: string;
  phone: string | null;
  city: string | null;
};

function initialsOf(name: string): string {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part.charAt(0))
    .join("");
}

export type AccountRoute =
  | "/account"
  | "/account/orders"
  | "/account/favorites"
  | "/account/warranty"
  | "/account/notifications"
  | "/account/profile";

type AccountNavItem = {
  href: AccountRoute;
  label: string;
  Icon: typeof Bell;
  badge?: "wishlist" | "unread";
};

const accountNav: AccountNavItem[] = [
  { href: "/account", label: "نمای کلی", Icon: LayoutDashboard },
  { href: "/account/orders", label: "سفارش‌ها", Icon: Package },
  { href: "/account/favorites", label: "علاقه‌مندی‌ها", Icon: Heart, badge: "wishlist" },
  { href: "/account/warranty", label: "گارانتی و سرویس", Icon: ShieldCheck },
  { href: "/account/notifications", label: "اعلان‌ها", Icon: Bell, badge: "unread" },
  { href: "/account/profile", label: "پروفایل و تنظیمات", Icon: UserRound },
];

type ShellContextValue = {
  user: ShellUser;
  unread: number;
  markAllRead: () => void;
  consumeUnread: (id: string) => void;
  readIds: string[];
  logout: () => Promise<void>;
};
const ShellContext = React.createContext<ShellContextValue | null>(null);

export function useAccountShell(): ShellContextValue {
  const ctx = React.useContext(ShellContext);
  if (!ctx) throw new Error("useAccountShell must be used inside AccountShell");
  return ctx;
}

export function AccountShell({
  children,
  user,
  initialUnreadIds,
}: {
  children: React.ReactNode;
  user: ShellUser;
  initialUnreadIds: string[];
}) {
  const pathname = usePathname();
  const router = useRouter();
  const wishlist = useWishlist();
  const [readIds, setReadIds] = React.useState<string[]>([]);
  const current = accountNav.find((item) => item.href === pathname);
  const crumbs: Crumb[] = current && current.href !== "/account"
    ? [{ label: "حساب کاربری", href: "/account" }, { label: current.label }]
    : [{ label: "حساب کاربری" }];

  const logout = React.useCallback(async () => {
    await authClient.signOut();
    router.refresh();
  }, [router]);

  const value = React.useMemo<ShellContextValue>(() => {
    const unread = Math.max(0, initialUnreadIds.filter((id) => !readIds.includes(id)).length);
    return {
      user,
      unread,
      readIds,
      markAllRead: () => setReadIds(initialUnreadIds),
      consumeUnread: (id: string) =>
        setReadIds((prev) => (prev.includes(id) ? prev : [...prev, id])),
      logout,
    };
  }, [user, readIds, initialUnreadIds, logout]);

  return (
    <ShellContext.Provider value={value}>
      <div className="mx-auto max-w-6xl px-5 pb-24 pt-28 sm:px-8 sm:pt-32 lg:pb-16">
        <Breadcrumb items={crumbs} className="mb-5" />

        {/* member band */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="relative overflow-hidden rounded-[28px] border border-border bg-card/50 p-6 backdrop-blur-md sm:p-7"
        >
          <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(120deg,color-mix(in_oklab,var(--iris)_16%,transparent),transparent_45%,color-mix(in_oklab,var(--aqua)_12%,transparent))]" />
          <div className="pointer-events-none absolute inset-0 dot-grid opacity-30" />
          <div className="relative flex flex-wrap items-center gap-5">
            <span className="grid size-14 shrink-0 place-items-center rounded-2xl border border-border bg-background/60 text-[15px] font-semibold">
              {initialsOf(user.name)}
            </span>
            <div className="min-w-0 flex-1 basis-[calc(100%-4.5rem)] sm:basis-auto">
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="text-lg font-semibold tracking-tight">{user.name}</h1>
                <Badge variant="accent" className="gap-1">
                  <Sparkles className="size-2.5" />
                  نیر‌ی کلاب — نشان {accountUser.tier}
                </Badge>
              </div>
              <p className="mt-1.5 text-[11.5px] text-muted-foreground">
                عضو از {accountUser.memberSince} · {user.city ?? "—"} ·{" "}
                <span className="tnum">{formatPrice(accountUser.points)}</span> امتیاز
              </p>
            </div>
            <div className="flex w-full items-center justify-between gap-2 sm:w-auto sm:justify-end">
              <div className="hidden text-left sm:block">
                <p className="text-[11px] text-muted-foreground">پیشرفت تا نشان ابسیدین</p>
                <div className="mt-1.5 h-1.5 w-40 overflow-hidden rounded-full bg-border/60">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${accountUser.tierProgress}%` }}
                    transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
                    className="h-full rounded-xl bg-[linear-gradient(90deg,var(--iris),var(--aqua))]"
                  />
                </div>
              </div>
              <Button variant="ghost" size="sm" onClick={() => void logout()} className="gap-1.5 text-muted-foreground">
                <LogOut className="size-3.5" />
                خروج
              </Button>
            </div>
          </div>
        </motion.div>

        <div className="mt-6 grid min-w-0 grid-cols-1 gap-6 lg:grid-cols-[236px_minmax(0,1fr)] lg:gap-8">
          {/* nav */}
          <nav aria-label="ناوبری پنل کاربری" className="lg:sticky lg:top-24 lg:self-start">
            <ul className="flex gap-2 overflow-x-auto pb-2 lg:flex-col lg:overflow-visible lg:pb-0">
              {accountNav.map((item) => {
                const active = pathname === item.href;
                const badge =
                  item.badge === "wishlist"
                    ? wishlist.count
                    : item.badge === "unread"
                      ? value.unread
                      : 0;
                return (
                  <li key={item.href} className="shrink-0 lg:shrink">
                    <Link
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      className={cn(
                        "relative flex items-center gap-2.5 rounded-2xl border px-4 py-2.5 text-[12.5px] transition-all duration-300",
                        active
                          ? "border-transparent text-foreground"
                          : "border-transparent text-muted-foreground hover:bg-card/60 hover:text-foreground",
                      )}
                    >
                      {active && (
                        <motion.span
                          layoutId="account-nav-pill"
                          className="absolute inset-0 rounded-2xl border border-border bg-card/70 backdrop-blur-md"
                          transition={{ type: "spring", stiffness: 380, damping: 30 }}
                        />
                      )}
                      <item.Icon className={cn("relative size-4", active && "text-iris")} />
                      <span className="relative">{item.label}</span>
                      {badge > 0 && (
                        <span className="relative ms-auto grid min-w-5 place-items-center rounded-lg bg-primary px-1.5 py-0.5 text-[11px] font-semibold text-primary-foreground tnum">
                          {badge.toLocaleString("fa-IR")}
                        </span>
                      )}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* board */}
          <div className="min-w-0">
            <AnimatePresence mode="wait">
              <motion.div
                key={pathname}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              >
                {children}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </ShellContext.Provider>
  );
}
