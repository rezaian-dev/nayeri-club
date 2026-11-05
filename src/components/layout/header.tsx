import Link from "next/link";
import { ArrowUpLeft, Phone, UserRound } from "lucide-react";

import { navItems } from "@/lib/navigation";
import { Button } from "@/components/ui/button";
import { HeaderBar } from "@/components/layout/header-bar";
import { HeaderNav } from "@/components/layout/header-nav";
import { Logo } from "@/components/layout/logo";
import { ThemeToggle } from "@/components/layout/theme-toggle";

/** Site header. Server-rendered; only the scroll bar and the nav indicators are client components. */
export function Header() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-4">
      <HeaderBar>
        <Link href="/" aria-label="گالری ساعت نیر‌ی — خانه" className="shrink-0">
          <Logo />
        </Link>

        {/* 🧭 the logo already leads home, so the header menu starts at the first section */}
        <HeaderNav items={navItems.filter((item) => item.href !== "/").map(({ href, label }) => ({ href, label }))} />

        <div className="flex items-center gap-2">
          <a
            href="tel:+982122600000"
            className="hidden items-center gap-2 rounded-lg border border-border px-3.5 py-2 text-[12px] text-muted-foreground transition-colors hover:border-foreground/20 hover:text-foreground xl:flex"
          >
            <Phone className="size-3.5" />
            <span dir="ltr" className="tnum">
              ۰۲۱ ۲۲۶۰ ۰۰۰۰
            </span>
          </a>
          <Link
            href="/account"
            aria-label="پنل کاربری نیر‌ی کلاب"
            className="grid size-11 place-items-center rounded-full border border-border text-muted-foreground transition-all duration-300 hover:scale-105 hover:border-foreground/25 hover:text-foreground sm:size-9"
          >
            <UserRound className="size-4" />
          </Link>
          <ThemeToggle />
          <Button asChild variant="solid" size="sm" className="hidden md:inline-flex">
            <Link href="/contact">
              رزرو بازدید
              <ArrowUpLeft className="size-3.5" />
            </Link>
          </Button>
        </div>
      </HeaderBar>
    </header>
  );
}
