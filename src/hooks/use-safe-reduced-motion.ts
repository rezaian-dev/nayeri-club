"use client";

import { useReducedMotion } from "motion/react";
import { useSyncExternalStore } from "react";

const emptySubscribe = () => () => {};

/**
 * Motion's `useReducedMotion` already returns `true` on the very first client
 * render for users who prefer reduced motion. Rendering different markup on that
 * first render breaks hydration, so we keep it `false` until after mount.
 */
export function useSafeReducedMotion() {
  const reduce = useReducedMotion();
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );
  return mounted && Boolean(reduce);
}
