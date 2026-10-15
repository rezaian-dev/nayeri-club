import type { Metadata } from "next";

import { OrdersBoard } from "@/components/account/boards";

export const metadata: Metadata = { title: "سفارش‌ها — پنل کاربری" };

export default function AccountOrdersPage() {
  return (
    <>
      <header className="mb-4">
        <h2 className="text-[15px] font-semibold tracking-tight">سفارش‌ها</h2>
        <p className="mt-1 text-[11px] text-muted-foreground">
          خط زمانی هر سفارش تا لحظه‌ی تحویل در گالری؛ برای جزئیات، روی هر ردیف بزنید.
        </p>
      </header>
      <OrdersBoard />
    </>
  );
}
