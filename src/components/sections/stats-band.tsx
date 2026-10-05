import { div as MotionDiv } from "motion/react-client";

import { CountUp, Reveal } from "@/components/motion/primitives";
import { stats } from "@/lib/data/content";

export function StatsBand() {
  return (
    <section aria-label="آمار گالری نیر‌ی" className="mx-auto max-w-6xl px-5 py-10 sm:px-8 lg:py-16">
      <Reveal>
        <div className="relative overflow-hidden rounded-[32px] border border-border bg-card/40 px-6 py-9 backdrop-blur-md sm:px-10">
          <div className="pointer-events-none absolute inset-0 grid-lines opacity-40" />
          <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-iris/60 to-transparent" />

          <div className="relative grid grid-cols-2 gap-y-9 sm:grid-cols-4">
            {stats.map((stat, i) => (
              <MotionDiv
                key={stat.label}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
                className="relative px-3 text-center sm:px-6"
              >
                {i !== 0 && (
                  <span className="absolute inset-y-1 right-0 hidden w-px bg-gradient-to-b from-transparent via-border to-transparent sm:block" />
                )}
                <p className="font-latin text-3xl font-light tracking-tight sm:text-[2.4rem]">
                  <CountUp to={stat.value} decimals={stat.value % 1 !== 0 ? 1 : 0} />
                  <span className="mr-1 text-sm text-muted-foreground">{stat.suffix}</span>
                </p>
                <p className="mt-2 text-[11.5px] text-muted-foreground">{stat.label}</p>
              </MotionDiv>
            ))}
          </div>
        </div>
      </Reveal>
    </section>
  );
}
