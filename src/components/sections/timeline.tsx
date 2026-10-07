import { div as MotionDiv } from "motion/react-client";

import { timeline } from "@/lib/data/content";
import { ScrollRail } from "@/components/motion/scroll-rail";

/** Chronology list. Server-rendered; only the scroll rail is a client component. */
export function Timeline() {
  return (
    <ScrollRail>
      <ol className="space-y-10">
        {timeline.map((item, i) => (
          <li key={item.year} className="relative">
            <MotionDiv
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-15% 0px" }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className={`relative pr-11 md:grid md:grid-cols-2 md:gap-12 md:pr-0 ${
                i % 2 === 0 ? "" : "md:[direction:ltr]"
              }`}
            >
              {/* dot */}
              <span className="absolute right-[9px] top-4 z-10 grid size-3.5 place-items-center md:right-1/2 md:translate-x-1/2">
                <span className="absolute size-3.5 rounded-full border border-iris/40" />
                <span className="size-1.5 rounded-full bg-iris shadow-[0_0_12px_2px_var(--iris)]" />
              </span>

              <div
                className={`rounded-3xl border border-border bg-card/50 p-5 backdrop-blur-sm transition-colors hover:border-foreground/20 md:p-6 ${
                  i % 2 === 0 ? "md:col-start-2 md:text-right" : "md:col-start-1 md:text-right"
                }`}
              >
                <span className="font-latin text-[13px] tracking-[0.2em] text-iris tnum">
                  {item.year}
                </span>
                <h3 className="mt-2 text-[15px] font-semibold tracking-tight">{item.title}</h3>
                <p className="mt-2 text-[12.5px] leading-7 text-muted-foreground">{item.text}</p>
              </div>
            </MotionDiv>
          </li>
        ))}
      </ol>
    </ScrollRail>
  );
}
