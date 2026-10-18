"use client";

import * as React from "react";

/**
 * Lightweight SVG area chart — deterministic geometry, hover readout, and it
 * scales fluidly with its container (no chart library, no layout shift).
 */
export function AreaChart({
  values,
  labels,
  color = "var(--iris)",
  height = 220,
  format = (v: number) => String(v),
}: {
  values: number[];
  labels?: string[];
  color?: string;
  height?: number;
  format?: (value: number) => string;
}) {
  const [hover, setHover] = React.useState<number | null>(null);
  const id = React.useId();
  const W = 600;
  const H = height;
  const pad = 14;
  const max = Math.max(...values) * 1.08;
  const min = Math.min(...values) * 0.92;
  const x = (i: number) => pad + (i * (W - pad * 2)) / (values.length - 1);
  const y = (v: number) => H - pad - ((v - min) / (max - min)) * (H - pad * 2);
  const line = values.map((v, i) => `${i ? "L" : "M"}${x(i).toFixed(1)} ${y(v).toFixed(1)}`).join("");
  const area = `${line}L${x(values.length - 1)} ${H}L${x(0)} ${H}Z`;
  const last = values.length - 1;

  return (
    <div className="relative select-none">
      <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" className="block h-[220px] w-full" role="img" aria-label="نمودار">
        <defs>
          <linearGradient id={id} x1="0" x2="0" y1="0" y2="1">
            <stop offset="0" stopColor={color} stopOpacity="0.32" />
            <stop offset="1" stopColor={color} stopOpacity="0" />
          </linearGradient>
        </defs>
        {[0.25, 0.5, 0.75].map((t) => (
          <line key={t} x1="0" x2={W} y1={H * t} y2={H * t} stroke="currentColor" strokeOpacity="0.07" strokeDasharray="4 8" vectorEffect="non-scaling-stroke" />
        ))}
        <path d={area} fill={`url(#${id})`} />
        <path d={line} fill="none" stroke={color} strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
        {hover !== null && (
          <line x1={x(hover)} x2={x(hover)} y1="0" y2={H} stroke={color} strokeOpacity="0.35" vectorEffect="non-scaling-stroke" />
        )}
      </svg>

      {/* hit areas */}
      <div className="absolute inset-0 flex" onMouseLeave={() => setHover(null)}>
        {values.map((_, i) => (
          <div key={i} className="h-full flex-1" onMouseEnter={() => setHover(i)} onTouchStart={() => setHover(i)} />
        ))}
      </div>

      {hover !== null && (
        <div
          className="pointer-events-none absolute -top-1 z-10 -translate-x-1/2 rounded-lg border border-border bg-popover px-2.5 py-1.5 text-[12px] shadow-lg"
          style={{ insetInlineStart: `${(hover / last) * 100}%` }}
        >
          <span className="font-semibold tnum">{format(values[hover])}</span>
          {labels && <span className="ms-2 text-muted-foreground">{labels[hover]}</span>}
        </div>
      )}

      {labels && (
        <div className="mt-2 flex justify-between gap-1 text-[11px] text-muted-foreground">
          {labels.map((label, i) => (
            <span key={label} className={i % 2 && labels.length > 8 ? "hidden sm:inline" : ""}>
              {label}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}

/** Tiny inline trend line for KPI cards. */
export function Spark({ values, color = "var(--iris)" }: { values: number[]; color?: string }) {
  const W = 120;
  const H = 36;
  const max = Math.max(...values);
  const min = Math.min(...values);
  const pts = values.map((v, i) => {
    const px = (i * W) / (values.length - 1);
    const py = H - 4 - ((v - min) / (max - min || 1)) * (H - 8);
    return `${i ? "L" : "M"}${px.toFixed(1)} ${py.toFixed(1)}`;
  });
  return (
    <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" className="h-9 w-full" aria-hidden>
      <path d={pts.join("")} fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}
