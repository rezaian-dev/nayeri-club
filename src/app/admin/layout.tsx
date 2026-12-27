import type { Metadata } from "next";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { AntdRegistry } from "@ant-design/nextjs-registry";

import { auth } from "@/lib/auth";
import { AdminProvider } from "@/components/admin/admin-provider";
import { AdminFrame } from "@/components/admin/frame";

export const metadata: Metadata = {
  title: "پنل مدیریت",
  description: "پنل داخلی گالری ساعت نیر‌ی، فروش، سفارش‌ها، محصولات و پیام‌ها.",
  robots: { index: false, follow: false },
};

/**
 * Admin lives on its own chrome (Ant Design + the admin frame). The storefront
 * header, footer and mobile dock never render on admin routes.
 */
export default async function AdminLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  // Server-side check: only signed-in users with the admin role get past this layout.
  const session = await auth.api.getSession({ headers: await headers() });
  if (session?.user.role !== "admin") redirect("/account");

  return (
    <div className="relative min-h-dvh bg-background">
      <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute inset-0" style={{ background: "radial-gradient(80% 55% at 88% -8%, var(--wash-1), transparent 62%)" }} />
        <div className="absolute inset-0" style={{ background: "radial-gradient(60% 50% at 0% 100%, var(--wash-2), transparent 60%)" }} />
      </div>
      <AntdRegistry>
        <AdminProvider>
          <AdminFrame>{children}</AdminFrame>
        </AdminProvider>
      </AntdRegistry>
    </div>
  );
}
