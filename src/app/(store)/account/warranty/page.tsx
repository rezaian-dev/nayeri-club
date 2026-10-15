import type { Metadata } from "next";

import { WarrantyBoard } from "@/components/account/boards";

export const metadata: Metadata = { title: "گارانتی و سرویس — پنل کاربری" };

export default function AccountWarrantyPage() {
  return (
    <>
      <header className="mb-4">
        <h2 className="text-[15px] font-semibold tracking-tight">گارانتی و سرویس</h2>
        <p className="mt-1 text-[11px] text-muted-foreground">
          شناسنامه‌ی دیجیتال هر قطعه، پوشش فعال و تاریخچه‌ی کامل کارگاه.
        </p>
      </header>
      <WarrantyBoard />
    </>
  );
}
