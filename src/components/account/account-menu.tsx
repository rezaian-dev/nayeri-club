"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { DirectionProvider } from "@radix-ui/react-direction";
import { LogIn, LogOut, Package, Settings, UserRound } from "lucide-react";
import { toast } from "sonner";

import { authClient } from "@/lib/auth-client";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

/** Account menu in the storefront header. Session state stays client-side so the header remains statically renderable. */
export function AccountMenu() {
  const router = useRouter();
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

  return (
    <DirectionProvider dir="rtl">
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
        <Button
          type="button"
          variant="ghost"
          size="icon-sm"
          aria-label="حساب کاربری"
          aria-busy={isPending}
          data-testid="account-menu-trigger"
          className="rounded-full border border-border text-muted-foreground hover:border-foreground/25 hover:text-foreground"
        >
          <UserRound className="size-4" aria-hidden />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        {isPending ? (
          <DropdownMenuItem disabled>در حال بررسی حساب…</DropdownMenuItem>
        ) : user ? (
          <>
            <DropdownMenuLabel className="max-w-56">
              <span className="block truncate">{user.name}</span>
              <span className="mt-0.5 block truncate text-[11px] font-normal text-muted-foreground" dir="ltr">
                {user.email}
              </span>
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem asChild>
              <Link href="/account">
                <UserRound className="size-4" aria-hidden />
                نمای کلی حساب
              </Link>
            </DropdownMenuItem>
            <DropdownMenuItem asChild>
              <Link href="/account/orders">
                <Package className="size-4" aria-hidden />
                سفارش‌های من
              </Link>
            </DropdownMenuItem>
            <DropdownMenuItem asChild>
              <Link href="/account/profile">
                <Settings className="size-4" aria-hidden />
                پروفایل و تنظیمات
              </Link>
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem disabled={signingOut} onSelect={() => void signOut()}>
              <LogOut className="size-4" aria-hidden />
              {signingOut ? "در حال خروج…" : "خروج از حساب"}
            </DropdownMenuItem>
          </>
        ) : (
          <DropdownMenuItem asChild>
            <Link href="/account">
              <LogIn className="size-4" aria-hidden />
              ورود یا ساخت حساب
            </Link>
          </DropdownMenuItem>
        )}
        </DropdownMenuContent>
      </DropdownMenu>
    </DirectionProvider>
  );
}
