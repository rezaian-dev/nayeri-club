import { span as MotionSpan } from "motion/react-client";
import { Diamond } from "lucide-react";
import { Marquee } from "@/components/motion/primitives";

const persian = [
  "دقتِ کرونومتری",
  "قابِ دست‌ساز",
  "حرکتِ خودکار",
  "صفحه‌ی هفت‌لایه",
  "۵ سال گارانتی",
  "تنظیم در شش موقعیت",
];

const latin = [
  "OBJETS DE TEMPS",
  "TÉHÉRAN",
  "EST. 1973",
  "MADE BY HAND",
  "CALIBRE NY",
  "SIX POSITIONS",
];

export function MarqueeBand() {
  return (
    <section
      aria-label="ویژگی‌های برند نیر‌ی"
      className="relative border-y border-border/70 bg-card/30 py-4 backdrop-blur-sm"
    >
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(90deg,transparent,color-mix(in_oklab,var(--iris)_8%,transparent),transparent)]" />
      <Marquee className="mask-fade-x">
        <div className="flex items-center">
          {persian.map((item, i) => (
            <span key={`${item}-${i}`} className="flex items-center">
              <span className="px-6 text-[12.5px] text-foreground/90">{item}</span>
              <Diamond className="size-2.5 text-iris/70" />
            </span>
          ))}
        </div>
      </Marquee>
      <Marquee reverse className="mask-fade-x mt-1.5 hidden sm:flex">
        <div className="flex items-center">
          {latin.map((item, i) => (
            <span key={`${item}-${i}`} className="flex items-center">
              <span className="px-6 font-latin text-[11px] tracking-[0.35em] text-muted-foreground/85">
                {item}
              </span>
              <MotionSpan className="h-1 w-1 rounded-full bg-aqua/60" />
            </span>
          ))}
        </div>
      </Marquee>
    </section>
  );
}
