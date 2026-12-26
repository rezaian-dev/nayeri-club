"use client";

import * as React from "react";
import Link from "next/link";
import type { Route } from "next";
import { usePathname, useRouter } from "next/navigation";
import { DirectionProvider } from "@radix-ui/react-direction";
import {
  Bell,
  ChevronDown,
  Heart,
  LayoutDashboard,
  LogOut,
  Package,
  Settings,
  ShieldCheck,
  UserRound,
  Wallet,
} from "lucide-react";
import { toast } from "sonner";

import { authClient } from "@/lib/auth-client";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

function initialsOf(name: string): string {
  return name
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part.charAt(0))
    .join("") || "U";
}

function UserAvatar({
  name,
  image,
  className,
}: {
  name: string;
  image?: string | null;
  className?: string;
}) {
  const [failedImage, setFailedImage] = React.useState<string | null>(null);
  const showImage = Boolean(image) && failedImage !== image;

  return (
    <span
      data-testid="account-avatar"
      aria-hidden="true"
      className={cn(
        "relative grid size-8 shrink-0 place-items-center overflow-hidden rounded-full border border-border bg-secondary text-[11px] font-semibold text-foreground",
        className,
      )}
    >
      {image && showImage ? (
        // Better Auth avatars can use arbitrary remote hosts; next/image would require host configuration.
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={image}
          alt=""
          className="size-full object-cover"
          referrerPolicy="no-referrer"
          onError={() => setFailedImage(image)}
        />
      ) : (
        <span>{initialsOf(name)}</span>
      )}
    </span>
  );
}

function AccountMenuLink({
  href,
  label,
  Icon,
}: {
  href: Route;
  label: string;
  Icon: typeof Bell;
}) {
  return (
    <DropdownMenuItem asChild className="cursor-pointer">
      <Link href={href}>
        <Icon className="size-4 shrink-0" aria-hidden />
        <span>{label}</span>
      </Link>
    </DropdownMenuItem>
  );
}

/** Account navigation in the storefront header. Guests go straight to the auth panel. */
export function AccountMenu() {
  const router = useRouter();
  const pathname = usePathname();
  const { data: session, isPending } = authClient.useSession();
  const [signingOut, setSigningOut] = React.useState(false);
  const user = session?.user;

  const signOut = React.useCallback(async () => {
    setSigningOut(true);
    try {
      const { error } = await authClient.signOut();
      if (error) {
        toast.error("خروج انجام نشد", { description: "دوباره تلاش کنید." });
        return;
      }
      toast.success("از حساب خارج شدید");
      router.refresh();
    } catch {
      toast.error("خطای شبکه", { description: "ارتباط با سرور برقرار نشد." });
    } finally {
      setSigningOut(false);
    }
  }, [router]);

  const isAuthPage = pathname === "/account" || pathname.startsWith("/account/");

  // The auth panel already provides sign-in/sign-up controls. Never render an
  // account dropdown or a redundant account icon on those pages for guests.
  if (isAuthPage && !user) return null;

  if (isPending) {
    return (
      <Button
        type="button"
        variant="ghost"
        size="icon-sm"
        aria-label="حساب کاربری"
        aria-busy="true"
        disabled
        className="rounded-full border border-border text-muted-foreground"
      >
        <UserRound className="size-4" aria-hidden />
      </Button>
    );
  }

  if (!user) {
    return (
      <Button asChild variant="ghost" size="sm" className="rounded-full border border-border px-4 text-muted-foreground hover:text-foreground">
        <Link href="/account" aria-label="ورود یا ساخت حساب" data-testid="account-auth-link">
          <span>ورود</span>
        </Link>
      </Button>
    );
  }

  return (
    <DirectionProvider dir="rtl">
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button
            type="button"
            variant="ghost"
            size="icon-sm"
            aria-label="حساب کاربری"
            data-testid="account-menu-trigger"
            className="relative rounded-full border border-border p-0 text-muted-foreground hover:border-foreground/25 hover:text-foreground"
          >
            <UserAvatar name={user.name} image={user.image} className="size-full border-0" />
            <ChevronDown
              aria-hidden
              className="absolute -bottom-0.5 -end-0.5 size-3 rounded-full border border-border bg-background p-0.5 text-muted-foreground"
            />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent
          align="end"
          sideOffset={10}
          collisionPadding={8}
          className="w-72 max-w-[calc(100vw-1rem)] overflow-anchor-none p-2"
        >
          <DropdownMenuLabel className="p-2">
            <div className="flex items-center gap-3">
              <UserAvatar name={user.name} image={user.image} className="size-10 text-xs" />
              <div className="min-w-0">
                <span className="block truncate text-[12.5px] font-semibold">{user.name}</span>
                <span className="mt-0.5 block truncate text-[11px] font-normal text-muted-foreground" dir="ltr">
                  {user.email}
                </span>
              </div>
            </div>
          </DropdownMenuLabel>
          <DropdownMenuSeparator />
          <AccountMenuLink href="/account" label="نمای کلی حساب" Icon={LayoutDashboard} />
          <AccountMenuLink href="/account/orders" label="سفارش‌های من" Icon={Package} />
          <AccountMenuLink href="/account#club-wallet" label="کیف پول و امتیازها" Icon={Wallet} />
          <AccountMenuLink href="/account/favorites" label="علاقه‌مندی‌ها" Icon={Heart} />
          <AccountMenuLink href="/account/warranty" label="گارانتی و سرویس" Icon={ShieldCheck} />
          <AccountMenuLink href="/account/notifications" label="اعلان‌ها" Icon={Bell} />
          <AccountMenuLink href="/account/profile" label="پروفایل و تنظیمات" Icon={Settings} />
          <DropdownMenuSeparator />
          <DropdownMenuItem
            disabled={signingOut}
            onSelect={() => void signOut()}
            className="cursor-pointer text-destructive focus:bg-destructive/10 focus:text-destructive"
          >
            <LogOut className="size-4 shrink-0" aria-hidden />
            {signingOut ? "در حال خروج…" : "خروج از حساب"}
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </DirectionProvider>
  );
}
