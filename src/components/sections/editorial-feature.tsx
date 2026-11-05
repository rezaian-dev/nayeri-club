import Image from "next/image";
import Link from "next/link";
import { ArrowUpLeft } from "lucide-react";

import { Button } from "@/components/ui/button";

/** Full-bleed editorial photograph: one large image, one quiet sentence, one link. */
export function EditorialFeature() {
  return (
    <section className="dark relative isolate min-h-[70svh] overflow-hidden bg-background text-foreground">
      <Image
        src="/images/editorial/dial-macro.jpg"
        alt="نمای نزدیک از صفحه‌ی آبی ساعت نیری با حکاکی خورشیدی"
        fill
        sizes="100vw"
        className="-z-10 object-cover"
      />
      <div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(to_top,rgb(8_9_14/0.85),rgb(8_9_14/0.15)_60%,rgb(8_9_14/0.35))]" />

      <div className="mx-auto flex min-h-[70svh] max-w-7xl items-end px-5 pb-16 sm:px-8 lg:pb-20">
        <div className="max-w-xl">
          <h2 className="text-[1.9rem] font-semibold leading-[1.3] text-white sm:text-[2.8rem]">
            هفت لایه لاک، یک صفحه.
          </h2>
          <p className="mt-5 max-w-md text-[14.5px] leading-8 text-white/80">
            صفحه‌ی هر ساعت از یک لایه‌ی مسی شروع می‌شود و با هفت لایه لاک، نور را به عمق می‌برد. هر لایه پیش از لایه‌ی بعد
            با دست خشک و صیقل داده می‌شود.
          </p>
          <Button asChild variant="outline" size="lg" className="group mt-8 border-white/25 text-white hover:bg-white/10">
            <Link href="/about">
              داستان کارگاه
              <ArrowUpLeft className="transition-transform duration-300 group-hover:-translate-x-1 group-hover:-translate-y-1" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
