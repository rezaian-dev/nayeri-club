/**
 * Ambient backdrop for the hero: slow Iris light fields, a fine grid and a
 * rotating orbit around the timepiece. Pure CSS and an inline SVG grain, so there
 * are no image requests and nothing for the main thread to decode.
 */
export function HeroBackdrop() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      {/* 🌌 two drifting light fields */}
      <div className="absolute -start-40 -top-48 size-[52rem] animate-drift bg-[radial-gradient(closest-side,rgb(124_108_255/0.2),rgb(124_108_255/0.05)_60%,transparent)] dark:bg-[radial-gradient(closest-side,rgb(124_108_255/0.42),rgb(124_108_255/0.08)_60%,transparent)]" />
      <div className="absolute -bottom-56 -end-48 size-[48rem] animate-drift-slow bg-[radial-gradient(closest-side,rgb(120_130_160/0.12),transparent_70%)] dark:bg-[radial-gradient(closest-side,rgb(190_200_230/0.16),transparent_70%)]" />

      {/* 📐 fine light grid, faded toward the edges */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgb(127_127_160/0.07)_1px,transparent_1px),linear-gradient(to_bottom,rgb(127_127_160/0.07)_1px,transparent_1px)] dark:bg-[linear-gradient(to_right,rgb(255_255_255/0.035)_1px,transparent_1px),linear-gradient(to_bottom,rgb(255_255_255/0.035)_1px,transparent_1px)] bg-[size:72px_72px] [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_72%)]" />

      {/* 🪐 orbit ring behind the watch */}
      <div className="absolute start-1/2 top-[46%] size-[min(130vw,58rem)] -translate-x-1/2 -translate-y-1/2 animate-orbit rounded-full border border-foreground/10">
        <span className="absolute start-1/2 top-0 size-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-iris shadow-[0_0_18px_4px_rgb(157_144_255/0.7)]" />
      </div>
      <div className="absolute start-1/2 top-[46%] size-[min(96vw,44rem)] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-foreground/10" />

      {/* 🎞️ film grain for depth */}
      <svg className="absolute inset-0 size-full opacity-[0.06] mix-blend-overlay">
        <filter id="hero-grain">
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" stitchTiles="stitch" />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter="url(#hero-grain)" />
      </svg>
    </div>
  );
}
