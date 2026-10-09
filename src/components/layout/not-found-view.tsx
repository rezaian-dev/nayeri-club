import Link from "next/link";
import { ArrowLeft, Compass } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Watch } from "@/components/watch/watch";
import { products } from "@/lib/data/content";

/** 🧭 Persian 404 view shared by the root and storefront boundaries. */
export function NotFoundView() {
  return (
    <section className="relative mx-auto flex min-h-[80vh] max-w-3xl flex-col items-center justify-center px-5 py-28 text-center">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(60%_50%_at_50%_40%,color-mix(in_oklab,var(--iris)_18%,transparent),transparent)]" />
      <div className="w-40 opacity-90">
        <Watch
          palette={products[6].palette}
          dialStyle="skeleton"
          showBracelet={false}
        />
      </div>
      <p className="mt-8 font-latin text-[11px] tracking-[0.4em] text-muted-foreground">
        ERROR 404
      </p>
      <h1 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">
        این صفحه، وقتی برای خودش پیدا نکرد
      </h1>
      <p className="mt-4 max-w-md text-[13px] leading-8 text-muted-foreground">
        نشانی‌ای که دنبالش بودید وجود ندارد یا جابه‌جا شده است. می‌توانید به مجموعه
        برگردید یا با گالری تماس بگیرید.
      </p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <Button asChild variant="solid" size="lg">
          <Link href="/">
            <Compass className="size-4" />
            بازگشت به خانه
          </Link>
        </Button>
        <Button asChild variant="glass" size="lg">
          <Link href="/collections">
            دیدن مجموعه
            <ArrowLeft className="size-4" />
          </Link>
        </Button>
      </div>
    </section>
  );
}
