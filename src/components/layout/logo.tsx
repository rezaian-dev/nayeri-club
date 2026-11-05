import { cn } from "@/lib/utils";

/**
 * NAYERI monogram — a watch bezel that frames the "N" of the house.
 * Pure SVG + gradients so it stays crisp at 16px (favicon) and 48px (header).
 */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 48"
      className={cn("size-10", className)}
      aria-hidden
      fill="none"
    >
      <defs>
        <linearGradient id="nayeriTile" x1="6" y1="4" x2="42" y2="44" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#1a1f2e" />
          <stop offset="48%" stopColor="#0d1120" />
          <stop offset="100%" stopColor="#171b2b" />
        </linearGradient>
        <linearGradient id="nayeriRing" x1="8" y1="6" x2="40" y2="42" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#fbfdff" />
          <stop offset="35%" stopColor="#b9c2d4" />
          <stop offset="66%" stopColor="#7b8496" />
          <stop offset="100%" stopColor="#eef3fb" />
        </linearGradient>
        <linearGradient id="nayeriStem" x1="14" y1="34" x2="34" y2="14" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#8b7dff" />
          <stop offset="52%" stopColor="#c9b8ff" />
          <stop offset="100%" stopColor="#4fe3f0" />
        </linearGradient>
        <radialGradient id="nayeriGlow" cx="50%" cy="18%" r="70%">
          <stop offset="0%" stopColor="#8b7dff" stopOpacity="0.5" />
          <stop offset="100%" stopColor="#8b7dff" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* tile */}
      <rect x="1.1" y="1.1" width="45.8" height="45.8" rx="14.4" fill="url(#nayeriTile)" />
      <rect x="1.1" y="1.1" width="45.8" height="45.8" rx="14.4" fill="url(#nayeriGlow)" />
      <rect
        x="1.1"
        y="1.1"
        width="45.8"
        height="45.8"
        rx="14.4"
        stroke="url(#nayeriRing)"
        strokeOpacity="0.55"
        strokeWidth="1.1"
      />
      <rect
        x="4.2"
        y="4.2"
        width="39.6"
        height="39.6"
        rx="11.6"
        stroke="url(#nayeriRing)"
        strokeOpacity="0.18"
        strokeWidth="0.8"
      />

      {/* bezel ticks */}
      <g stroke="url(#nayeriRing)" strokeOpacity="0.75" strokeLinecap="round" strokeWidth="1.4">
        <path d="M24 5.6v2.9" />
        <path d="M24 39.5v2.9" />
        <path d="M5.6 24h2.9" />
        <path d="M39.5 24h2.9" />
      </g>

      {/* monogram N */}
      <path
        d="M16.4 33.4V15.9c0-.6.75-.86 1.14-.4l12.6 16.1c.4.5 1.26.2 1.26-.45V14.6"
        stroke="url(#nayeriStem)"
        strokeWidth="2.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* second-hand accent */}
      <path d="M24 23.2 29.4 17" stroke="#fbfdff" strokeOpacity="0.55" strokeWidth="1" strokeLinecap="round" />
      <circle cx="24" cy="24" r="1.5" fill="#fbfdff" fillOpacity="0.85" />
    </svg>
  );
}

export function Logo({
  className,
  subtitle = "گالری ساعت",
}: {
  className?: string;
  subtitle?: string;
}) {
  return (
    <span className={cn("group flex items-center gap-2.5", className)}>
      <LogoMark className="size-10 shrink-0 transition-transform duration-500 group-hover:rotate-6" />
      <span className="flex flex-col leading-none">
        <span className="font-latin text-[16.5px] font-semibold tracking-[0.44em] text-foreground">
          NAYERI
        </span>
        <span className="mt-1 text-[11px] tracking-[0.2em] text-muted-foreground">
          {subtitle}
        </span>
      </span>
    </span>
  );
}

/** compact mark used inside the admin sidebar */
export function LogoSquare({ className }: { className?: string }) {
  return <LogoMark className={cn("size-9", className)} />;
}
