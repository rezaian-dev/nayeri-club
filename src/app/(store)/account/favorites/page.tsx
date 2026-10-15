import type { Metadata } from "next";

import { FavoritesBoard } from "@/components/account/favorites-board";

export const metadata: Metadata = { title: "علاقه‌مندی‌ها — پنل کاربری" };

export default function AccountFavoritesPage() {
  return <FavoritesBoard />;
}
