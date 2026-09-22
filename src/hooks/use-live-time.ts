"use client";

import { useSyncExternalStore } from "react";

/**
 * Current time in whole seconds, `null` on the server.
 * Uses an external store so the component never re-renders during SSR/hydration
 * and only ticks once a second.
 */
export function useLiveSeconds(intervalMs = 1000) {
  return useSyncExternalStore(
    (onChange) => {
      const id = setInterval(onChange, intervalMs);
      return () => clearInterval(id);
    },
    () => Math.floor(Date.now() / 1000),
    () => null,
  );
}

export function splitTime(seconds: number | null) {
  if (seconds === null) return null;
  const d = new Date(seconds * 1000);
  return {
    date: d,
    h: d.getHours(),
    m: d.getMinutes(),
    s: d.getSeconds(),
    /** 0–11 for analog hands */
    h12: d.getHours() % 12,
  };
}
