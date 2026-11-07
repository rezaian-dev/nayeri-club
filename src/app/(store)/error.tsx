"use client";

// 🛟 Storefront error boundary: a calm Persian fallback instead of a blank crash page.
import { useEffect } from "react";
import Link from "next/link";
import { RotateCcw, TriangleAlert } from "lucide-react";

import { Button } from "@/components/ui/button";

export default function StoreError({
  error,
  retry,
}: {
  error: Error & { digest?: string };
  retry: () => void;
}) {
  useEffect(() => {
    // 🧾 Log for diagnostics; the visitor only sees the friendly message.
    console.error(error);
  }, [error]);

  return (
    <section className="mx-auto flex min-h-[60svh] max-w-xl flex-col items-center justify-center gap-6 px-5 py-20 text-center">
      <span className="grid size-14 place-items-center rounded-2xl border border-border bg-card/60 text-iris backdrop-blur-md">
        <TriangleAlert className="size-6" />
      </span>
      <div className="space-y-3">
        <h1 className="text-2xl font-semibold tracking-tight">مشکلی پیش آمد</h1>
        <p className="text-sm leading-7 text-muted-foreground">
          در بارگذاری این صفحه خطایی رخ داد. لطفاً دوباره تلاش کنید. اگر مشکل ادامه داشت، از طریق صفحه‌ی تماس با ما در ارتباط باشید.
        </p>
        {error.digest ? (
          <p className="font-latin text-[11px] tracking-wider text-muted-foreground tnum">کد خطا: {error.digest}</p>
        ) : null}
      </div>
      <div className="flex flex-wrap items-center justify-center gap-3">
        <Button variant="glass" onClick={() => retry()}>
          <RotateCcw className="size-4 text-iris" />
          تلاش دوباره
        </Button>
        <Button asChild variant="outline">
          <Link href="/">بازگشت به صفحه‌ی اصلی</Link>
        </Button>
      </div>
    </section>
  );
}
