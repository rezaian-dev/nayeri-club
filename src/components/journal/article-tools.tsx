"use client";

import * as React from "react";
import { toast } from "sonner";
import { Link2 } from "lucide-react";

import {
  RubikaIcon,
  TelegramIcon,
  WhatsAppIcon,
} from "@/components/layout/brand-icons";

/**
 * ردیف هم‌رسانی یادداشت‌ها. پیوند صفحه فقط هنگام کلیک خوانده می‌شود
 * (بدون effect و بدون عدم‌تطابق هیدریشن). شبکه‌ها محدود به
 * اینستاگرام/واتس‌اپ/تلگرام/روبیکا هستند؛ برای روبیکا پیوند کپی می‌شود.
 */
export function ArticleShare({ title }: { title: string }) {
  const share = React.useCallback(
    (kind: "telegram" | "whatsapp" | "rubika" | "copy") => {
      const url = typeof window !== "undefined" ? window.location.href : "";
      const text = `${title} — ژورنال نیر‌ی`;
      if (kind === "telegram") {
        window.open(`https://t.me/share/url?url=${encodeURIComponent(url)}&text=${encodeURIComponent(text)}`, "_blank", "noopener");
        return;
      }
      if (kind === "whatsapp") {
        window.open(`https://wa.me/?text=${encodeURIComponent(`${text} ${url}`)}`, "_blank", "noopener");
        return;
      }
      navigator.clipboard
        ?.writeText(url)
        .then(() =>
          toast.success(
            kind === "rubika" ? "پیوند کپی شد — در روبیکا هم‌رسانی کنید" : "پیوند یادداشت کپی شد",
          ),
        )
        .catch(() => toast.error("کپی پیوند ممکن نشد"));
    },
    [title],
  );

  const buttons = [
    { key: "telegram" as const, label: "هم‌رسانی در تلگرام", Icon: TelegramIcon },
    { key: "whatsapp" as const, label: "هم‌رسانی در واتس‌اپ", Icon: WhatsAppIcon },
    { key: "rubika" as const, label: "کپی پیوند برای روبیکا", Icon: RubikaIcon },
    { key: "copy" as const, label: "کپی پیوند", Icon: Link2 },
  ];

  return (
    <div className="flex flex-wrap items-center gap-2.5 rounded-[24px] border border-border/70 bg-card/40 p-4 backdrop-blur-sm">
      <span className="ms-1 text-[11px] text-muted-foreground">هم‌رسانی این یادداشت:</span>
      {buttons.map(({ key, label, Icon }) => (
        <button
          key={key}
          type="button"
          onClick={() => share(key)}
          aria-label={label}
          title={label}
          className="grid size-11 sm:size-9 place-items-center rounded-full border border-border bg-background/50 text-muted-foreground transition-all duration-300 hover:scale-110 hover:border-transparent hover:bg-[linear-gradient(120deg,var(--iris),var(--aqua))] hover:text-white"
        >
          <Icon className="size-4" />
        </button>
      ))}
    </div>
  );
}
