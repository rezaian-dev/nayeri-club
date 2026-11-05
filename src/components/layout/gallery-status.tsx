"use client";

import * as React from "react";
import { span as MotionSpan } from "motion/react-client";
import { Clock3, MapPin } from "lucide-react";

import { pad, toFa } from "@/lib/utils";
import { splitTime, useLiveSeconds } from "@/hooks/use-live-time";

/** live clock + open/closed state of the Tehran gallery */
export function GalleryStatus() {
  const seconds = useLiveSeconds();
  const now = splitTime(seconds)?.date ?? null;
  const hours = now?.getHours() ?? 12;
  const open = hours >= 11 && hours < 20;

  return (
    <div className="relative overflow-hidden rounded-[26px] border border-border bg-card/50 p-5 backdrop-blur-xl">
      <div className="pointer-events-none absolute -right-10 -top-10 size-32 rounded-full bg-aqua/15 blur-[50px]" />
      <div className="flex items-center justify-between">
        <span className="inline-flex items-center gap-2 text-[11px] text-muted-foreground">
          <Clock3 className="size-3.5 text-iris" />
          زمانِ تهران
        </span>
        <span className="inline-flex items-center gap-1.5 rounded-lg border border-border/80 px-2.5 py-1 text-[11px]">
          <MotionSpan
            animate={{ opacity: [1, 0.35, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
            className={`size-1.5 rounded-full ${open ? "bg-emerald-400" : "bg-amber-400"} shadow-[0_0_10px_1px_currentColor]`}
          />
          {open ? "گالری باز است" : "گالری بسته است"}
        </span>
      </div>

      <p
        dir="ltr"
        className="mt-3 font-latin text-3xl font-light tracking-[0.10em] tnum text-foreground"
      >
        {now ? `${toFa(pad(now.getHours()))}:${toFa(pad(now.getMinutes()))}:${toFa(pad(now.getSeconds()))}` : "، :، :، "}
      </p>

      <p className="mt-2 flex items-center gap-1.5 text-[11.5px] text-muted-foreground">
        <MapPin className="size-3" />
        تهران، خیابان فرشته، شنبه تا پنجشنبه ۱۱ تا ۲۰
      </p>
    </div>
  );
}
