/**
 * Fixed ambient layer behind every storefront page: two slow Iris light fields and a
 * honeycomb pattern that fades toward the edges. One static SVG per theme, so it caches well,
 * and it reads in both themes through the dark: variant.
 */
export function PageBackdrop() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="absolute -start-48 -top-56 size-[44rem] animate-drift bg-[radial-gradient(closest-side,rgb(124_108_255/0.16),transparent_70%)] dark:bg-[radial-gradient(closest-side,rgb(124_108_255/0.26),transparent_70%)]" />
      <div className="absolute -end-56 top-[38%] size-[40rem] animate-drift-slow bg-[radial-gradient(closest-side,rgb(120_130_160/0.12),transparent_70%)] dark:bg-[radial-gradient(closest-side,rgb(190_200_230/0.09),transparent_70%)]" />
      <div aria-hidden className="absolute inset-0 bg-[url(/patterns/honeycomb-light.svg)] bg-cover bg-center dark:bg-[url(/patterns/honeycomb-dark.svg)] [mask-image:radial-gradient(ellipse_at_top,black_20%,transparent_78%)]" />
    </div>
  );
}
