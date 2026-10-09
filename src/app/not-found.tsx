// 🧭 Root 404: unknown URLs get the Persian page instead of Next.js defaults.
import type { Metadata } from "next";

import { NotFoundView } from "@/components/layout/not-found-view";

export const metadata: Metadata = {
  title: "صفحه یافت نشد",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return <NotFoundView />;
}
