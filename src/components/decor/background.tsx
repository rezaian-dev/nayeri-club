// 🌌 Ambient page background: static layers rendered on the server, no client JavaScript.
// Orbs use soft radial gradients and transform-only drift, so there is no costly blur filter.
import { PointerSpotlight } from "@/components/decor/pointer-spotlight";

const orb = "pointer-events-none absolute rounded-full animate-aurora will-change-transform";

export function Background() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      {/* base wash and sky light from the top edge */}
      <div className="absolute inset-0 bg-background" />
      <div
        className="absolute inset-x-0 top-0 h-[60vh]"
        style={{ background: "linear-gradient(180deg, var(--wash-1), transparent 80%)" }}
      />
      <div
        className="absolute inset-0"
        style={{ background: "radial-gradient(80% 60% at 100% 100%, var(--wash-2), transparent 60%)" }}
      />

      {/* drifting orbs: true circles with soft falloff */}
      <div
        className={`${orb} -right-[14%] -top-[16%] size-[46rem]`}
        style={{
          opacity: "var(--blob-1)",
          background: "radial-gradient(circle closest-side, color-mix(in oklab, var(--iris) 80%, transparent), transparent)",
        }}
      />
      <div
        className={`${orb} -bottom-[18%] -left-[14%] size-[40rem] [animation-delay:-7s]`}
        style={{
          opacity: "var(--blob-2)",
          background: "radial-gradient(circle closest-side, color-mix(in oklab, var(--aqua) 70%, transparent), transparent)",
        }}
      />
      <div
        className={`${orb} left-[44%] top-[40%] size-[28rem] [animation-delay:-13s]`}
        style={{
          opacity: "var(--blob-3)",
          background: "radial-gradient(circle closest-side, color-mix(in oklab, var(--orchid) 65%, transparent), transparent)",
        }}
      />

      {/* faint guilloché rosette: a watch-dial texture */}
      <svg
        viewBox="0 0 800 800"
        className="absolute -right-[28%] -top-[22%] size-[70rem] max-w-none opacity-[0.07] dark:opacity-[0.1]"
        fill="none"
        style={{
          stroke: "var(--iris)",
          maskImage: "radial-gradient(closest-side, #000 40%, transparent 100%)",
          WebkitMaskImage: "radial-gradient(closest-side, #000 40%, transparent 100%)",
        }}
      >
        {Array.from({ length: 9 }, (_, k) => (
          <circle key={k} cx="400" cy="400" r={120 + k * 34} strokeWidth="0.8" strokeDasharray={k % 2 ? "1 7" : undefined} />
        ))}
      </svg>

      <PointerSpotlight />

      {/* grain and vignette */}
      <div className="noise absolute inset-0" />
      <div className="absolute inset-0 bg-[radial-gradient(125%_100%_at_50%_45%,transparent_40%,color-mix(in_oklab,var(--background)_92%,transparent)_100%)]" />
    </div>
  );
}
