import type { Metadata } from "next";

import { NotificationsBoard } from "@/components/account/boards";

export const metadata: Metadata = { title: "اعلان‌ها — پنل کاربری" };

export default function AccountNotificationsPage() {
  return <NotificationsBoard />;
}
