import type { Metadata } from "next";
import { headers } from "next/headers";

import { auth } from "@/lib/auth";
import { accountNotifications } from "@/lib/data/account";
import { AccountShell } from "@/components/account/account-shell";
import { AuthPanel } from "@/components/auth/auth-panel";

export const metadata: Metadata = {
  robots: { index: false, follow: false },
  title: "پنل کاربری نیر‌ی کلاب",
  description:
    "سفارش‌ها، گارانتی و سرویس، علاقه‌مندی‌ها، اعلان‌ها و تنظیمات حساب عضویت گالری ساعت نیر‌ی.",
};

/** Server gate: signed-out visitors get the sign-in panel; signed-in users get the shell. */
export default async function AccountLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) return <AuthPanel />;

  const { user } = session;
  const initialUnreadIds = accountNotifications.filter((n) => !n.read).map((n) => n.id);

  return (
    <AccountShell
      user={{ name: user.name, email: user.email, phone: user.phone ?? null, city: user.city ?? null }}
      initialUnreadIds={initialUnreadIds}
    >
      {children}
    </AccountShell>
  );
}
