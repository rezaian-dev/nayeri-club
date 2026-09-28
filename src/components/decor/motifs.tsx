import * as React from "react";

/**
 * Horological line-art motifs. Every section of the storefront owns one of
 * these — they replace the generic square grids with drawings that belong to
 * watchmaking itself:
 *
 *  gear      — the gear train that carries power through the movement
 *  hairspring— the balance spring (Breguet overcoil) that regulates time
 *  guilloche — the machine-engraved rosette found on luxury dials
 *  minute    — the minute track printed around a dial
 *  pendulum  — swing arcs of a pendulum / balance wheel
 *  jewel     — jewel bearings that carry the pivots of the train
 *  engrave   — hand-engraved metal lines of the atelier
 *
 * All geometry is generated deterministically at module load, so the server
 * and client render identical markup (no hydration drift).
 */

export type Motif =
  | "gear"
  | "hairspring"
  | "guilloche"
  | "minute"
  | "pendulum"
  | "jewel"
  | "engrave";

const C = 400; // viewBox centre (800 × 800)

const f = (n: number) => Math.round(n * 10) / 10;

function gearPath(cx: number, cy: number, teeth: number, rOut: number, rIn: number) {
  const steps = teeth * 4;
  let d = "";
  for (let i = 0; i < steps; i++) {
    const a = (i / steps) * Math.PI * 2;
    // two points on the tooth tip, two on the root → trapezoidal teeth
    const rad = i % 4 < 2 ? rOut : rIn;
    d += `${i === 0 ? "M" : "L"}${f(cx + rad * Math.cos(a))} ${f(cy + rad * Math.sin(a))}`;
  }
  return d + "Z";
}

function circlePath(cx: number, cy: number, r: number) {
  return `M${f(cx - r)} ${f(cy)}a${f(r)} ${f(r)} 0 1 0 ${f(2 * r)} 0a${f(r)} ${f(r)} 0 1 0 ${f(-2 * r)} 0`;
}

function spiralPath(turns: number, pitch: number, start: number, steps = 40) {
  let d = "";
  const total = turns * steps;
  for (let i = 0; i <= total; i++) {
    const t = (i / steps) * Math.PI * 2;
    const r = start + (i / steps) * pitch;
    d += `${i === 0 ? "M" : "L"}${f(C + r * Math.cos(t))} ${f(C + r * Math.sin(t))}`;
  }
  return d;
}

/* ---------- precomputed geometry ---------- */

const gearD = [
  gearPath(C, C, 64, 372, 350),
  gearPath(C, C, 48, 268, 248),
  gearPath(C, C, 34, 186, 168),
  gearPath(C, C, 22, 118, 104),
];
const gearHubs = [circlePath(C, C, 60), circlePath(C, C, 28)];

const hairspringD = spiralPath(16, 380, 14, 36);

/** guilloché: interlocking epicycloid-like rosettes (closed curves) */
const guillocheD: string[] = (() => {
  const out: string[] = [];
  const curves = 12;
  const steps = 240;
  for (let c = 0; c < curves; c++) {
    const B = 40 + c * 9;
    const phase = c * 0.52;
    let d = "";
    for (let i = 0; i <= steps; i++) {
      const t = (i / steps) * Math.PI * 2;
      const x = C + 230 * Math.cos(t) + B * Math.cos(11 * t + phase);
      const y = C + 230 * Math.sin(t) + B * Math.sin(11 * t + phase);
      d += `${i === 0 ? "M" : "L"}${f(x)} ${f(y)}`;
    }
    out.push(d + "Z");
  }
  return out;
})();

/** minute track: 120 ticks, long every 5th, across ~300° */
const minuteD = (() => {
  let d = "";
  for (let i = 0; i < 120; i++) {
    const a = (i / 120) * Math.PI * 2 - Math.PI / 2;
    const long = i % 5 === 0;
    const r1 = long ? 330 : 342;
    const r2 = 360;
    d += `M${f(C + r1 * Math.cos(a))} ${f(C + r1 * Math.sin(a))}L${f(C + r2 * Math.cos(a))} ${f(C + r2 * Math.sin(a))}`;
  }
  return d;
})();

/** pendulum: concentric swing arcs from a pivot above the frame */
const pendulumD = (() => {
  const px = C;
  const py = -180;
  const out: string[] = [];
  for (let k = 0; k < 14; k++) {
    const r = 420 + k * 42;
    const a1 = (38 * Math.PI) / 180;
    const a2 = (142 * Math.PI) / 180;
    const x1 = px + r * Math.cos(a1);
    const y1 = py + r * Math.sin(a1);
    const x2 = px + r * Math.cos(a2);
    const y2 = py + r * Math.sin(a2);
    out.push(`M${f(x1)} ${f(y1)}A${r} ${r} 0 0 0 ${f(x2)} ${f(y2)}`);
  }
  return out.join("");
})();

/** jewel bearings: rings of jewels and their pivot holes */
const jewelRings = [40, 84, 130, 178, 226, 274, 322, 370];
const jewelD = jewelRings.map((r) => circlePath(C, C, r)).join("");
const jewelDots = (() => {
  let d = "";
  for (let i = 0; i < 36; i++) {
    const a = (i / 36) * Math.PI * 2;
    const r = 300;
    d += circlePath(f(C + r * Math.cos(a)), f(C + r * Math.sin(a)), 3.2);
  }
  return d;
})();

/** engraving: hand-cut lines whose wave amplitude swells toward the centre */
const engraveD = (() => {
  const out: string[] = [];
  const lines = 46;
  for (let l = 0; l < lines; l++) {
    const y0 = 40 + l * 16;
    let d = "";
    for (let x = 0; x <= 800; x += 16) {
      const dx = (x - C) / 400;
      const swell = Math.exp(-dx * dx * 1.6);
      const y = y0 + Math.sin(x * 0.034 + l * 0.22) * (6 + 34 * swell) * (0.6 + 0.4 * Math.cos(x * 0.011));
      d += `${x === 0 ? "M" : "L"}${f(x)} ${f(y)}`;
    }
    out.push(d);
  }
  return out;
})();

/* ---------- renderer ---------- */

function Paths({ motif }: { motif: Motif }) {
  switch (motif) {
    case "gear":
      return (
        <>
          {gearD.map((d, i) => (
            <path key={i} d={d} strokeWidth={i === 0 ? 1.2 : 1} />
          ))}
          {gearHubs.map((d, i) => (
            <path key={`h${i}`} d={d} strokeWidth={1} />
          ))}
        </>
      );
    case "hairspring":
      return <path d={hairspringD} strokeWidth={1.1} />;
    case "guilloche":
      return (
        <>
          {guillocheD.map((d, i) => (
            <path key={i} d={d} strokeWidth={0.9} />
          ))}
        </>
      );
    case "minute":
      return <path d={minuteD} strokeWidth={1.2} />;
    case "pendulum":
      return <path d={pendulumD} strokeWidth={1} strokeDasharray="2 6" />;
    case "jewel":
      return (
        <>
          <path d={jewelD} strokeWidth={1} />
          <path d={jewelDots} strokeWidth={1.4} />
        </>
      );
    case "engrave":
      return (
        <>
          {engraveD.map((d, i) => (
            <path key={i} d={d} strokeWidth={0.8} />
          ))}
        </>
      );
  }
}

/**
 * Absolutely positioned line-art layer. Place it inside a `relative
 * overflow-hidden` parent. `side` decides which edge it bleeds from, `scale`
 * its size relative to the container width.
 */
export function MotifArt({
  motif,
  side = "start",
  className = "",
  size = "min(78vw, 46rem)",
  opacity = 1,
}: {
  motif: Motif;
  side?: "start" | "end" | "center";
  className?: string;
  size?: string;
  opacity?: number;
}) {
  const pos =
    side === "start"
      ? { insetInlineStart: `calc(${size} * -0.34)` }
      : side === "end"
        ? { insetInlineEnd: `calc(${size} * -0.34)` }
        : { insetInlineStart: "50%", transform: "translateX(-50%)" };
  const fade = "radial-gradient(closest-side, #000 52%, transparent 100%)";
  return (
    <div
      aria-hidden
      className={`pointer-events-none absolute -top-[18%] aspect-square ${className}`}
      style={{
        width: size,
        opacity,
        ...pos,
        maskImage: fade,
        WebkitMaskImage: fade,
      }}
    >
      <svg
        viewBox="0 0 800 800"
        className="size-full overflow-visible"
        fill="none"
        style={{ stroke: "var(--band-accent, var(--iris))" }}
      >
        <Paths motif={motif} />
      </svg>
    </div>
  );
}
