// 🌌 Iris Prism background: a watch-inspired ambient layer rendered on the server.
// Every layer is a static gradient or a transform-only animation, so it stays cheap on phones.
import { PointerSpotlight } from "@/components/decor/pointer-spotlight";

const orb = "pointer-events-none absolute rounded-full animate-aurora will-change-transform";
const fadeMask = "radial-gradient(closest-side, #000 55%, transparent 100%)";

/** 60 minute ticks drawn once as static SVG markup. */
const ticks = Array.from({ length: 60 }, (_, k) => {
  const major = k % 5 === 0;
  const angle = (k / 60) * Math.PI * 2;
  const outer = 396;
  const inner = major ? 372 : 384;
  return {
    key: k,
    x1: 400 + Math.sin(angle) * inner,
    y1: 400 - Math.cos(angle) * inner,
    x2: 400 + Math.sin(angle) * outer,
    y2: 400 - Math.cos(angle) * outer,
    major,
  };
});

/** Guilloche rosettes: the engraved pattern used on fine watch dials, drawn once as static SVG. */
const rosettes = Array.from({ length: 24 }, (_, k) => ({ key: k, rotate: k * 7.5 }));
const rings = Array.from({ length: 12 }, (_, k) => 60 + k * 28);

export function Background() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      {/* base wash: iris light from the top, aqua glow from the bottom corner */}
      <div className="absolute inset-0 bg-background" />
      <div
        className="absolute inset-x-0 top-0 h-[64vh]"
        style={{ background: "linear-gradient(180deg, var(--wash-1), transparent 82%)" }}
      />
      <div
        className="absolute inset-0"
        style={{ background: "radial-gradient(80% 60% at 100% 100%, var(--wash-2), transparent 60%)" }}
      />

      {/* prism bezel: a conic light ring that turns very slowly, like light through a crystal */}
      <div
        className="absolute -right-[22%] -top-[18%] size-[62rem] animate-[spin_140s_linear_infinite] will-change-transform"
        style={{
          opacity: "var(--prism)",
          background:
            "conic-gradient(from 0deg, var(--iris), var(--aqua), var(--platinum), var(--orchid), var(--iris))",
          WebkitMask: "radial-gradient(closest-side, transparent 0 60%, #000 61% 62.5%, transparent 63.5% 70%, #000 71% 71.6%, transparent 72.5%)",
          mask: "radial-gradient(closest-side, transparent 0 60%, #000 61% 62.5%, transparent 63.5% 70%, #000 71% 71.6%, transparent 72.5%)",
        }}
      />

      {/* guilloche: an engraved rosette pattern, slow and faint, like light across a sunburst dial */}
      <svg
        viewBox="0 0 800 800"
        aria-hidden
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

      {/* dial: a faint minute track that turns the other way */}
      <svg
        viewBox="0 0 800 800"
        className="absolute -bottom-[30%] -left-[26%] size-[66rem] max-w-none animate-[spin_210s_linear_infinite_reverse] will-change-transform"
        fill="none"
        style={{
          opacity: "var(--dial)",
          stroke: "var(--iris)",
          WebkitMaskImage: fadeMask,
          maskImage: fadeMask,
        }}
      >
        <circle cx="400" cy="400" r="384" strokeWidth="0.8" />
        <circle cx="400" cy="400" r="300" strokeWidth="0.6" strokeDasharray="1 6" />
        {ticks.map((t) => (
          <line
            key={t.key}
            x1={t.x1}
            y1={t.y1}
            x2={t.x2}
            y2={t.y2}
            strokeWidth={t.major ? 1.6 : 0.8}
          />
        ))}
      </svg>

      {/* drifting orbs: true circles with soft falloff, transform-only motion */}
      <div
        className={`${orb} -right-[14%] top-[34%] size-[44rem]`}
        style={{
          opacity: "var(--blob-1)",
          background: "radial-gradient(circle closest-side, color-mix(in oklab, var(--iris) 80%, transparent), transparent)",
        }}
      />
      <div
        className={`${orb} -left-[16%] top-[8%] size-[38rem] [animation-delay:-7s]`}
        style={{
          opacity: "var(--blob-2)",
          background: "radial-gradient(circle closest-side, color-mix(in oklab, var(--aqua) 70%, transparent), transparent)",
        }}
      />
      <div
        className={`${orb} bottom-[-12%] left-[40%] size-[30rem] [animation-delay:-13s]`}
        style={{
          opacity: "var(--blob-3)",
          background: "radial-gradient(circle closest-side, color-mix(in oklab, var(--orchid) 65%, transparent), transparent)",
        }}
      />

      <PointerSpotlight />

      {/* grain and vignette */}
      <div className="noise absolute inset-0" />
      <div className="absolute inset-0 bg-[radial-gradient(125%_100%_at_50%_45%,transparent_40%,color-mix(in_oklab,var(--background)_92%,transparent)_100%)]" />
    </div>
  );
}
