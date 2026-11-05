// 🪨 Quiet background: a flat base, one engraved guilloche and a fine grain.
// Static SVG only, with a slow transform-only spin, so it stays light on phones.

/** Guilloche rosettes: the engraved pattern used on fine watch dials, drawn once as static SVG. */
const rosettes = Array.from({ length: 24 }, (_, k) => ({ key: k, rotate: k * 7.5 }));
const rings = Array.from({ length: 12 }, (_, k) => 60 + k * 28);
const fadeMask = "radial-gradient(closest-side, #000 55%, transparent 100%)";

export function Background() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-background">
      <svg
        viewBox="0 0 800 800"
        className="absolute -left-[34%] -top-[30%] size-[72rem] max-w-none animate-[spin_320s_linear_infinite] will-change-transform sm:-left-[20%]"
        fill="none"
        style={{
          opacity: "var(--guilloche)",
          stroke: "var(--platinum)",
          WebkitMaskImage: fadeMask,
          maskImage: fadeMask,
        }}
      >
        {rosettes.map((r) => (
          <ellipse key={r.key} cx="400" cy="400" rx="380" ry="150" strokeWidth="0.6" transform={`rotate(${r.rotate} 400 400)`} />
        ))}
        {rings.map((rad) => (
          <circle key={rad} cx="400" cy="400" r={rad} strokeWidth="0.5" strokeDasharray="2 5" />
        ))}
      </svg>

      <div className="noise absolute inset-0" />
    </div>
  );
}
