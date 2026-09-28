"use client";

import * as React from "react";

type WishlistValue = {
  items: string[];
  has: (slug: string) => boolean;
  toggle: (slug: string) => void;
  count: number;
};

const WishlistContext = React.createContext<WishlistValue | null>(null);
const STORAGE_KEY = "nayeri.wishlist";
const CHANGE_EVENT = "nayeri:wishlist";

function readSnapshot(): string {
  try {
    return window.localStorage.getItem(STORAGE_KEY) ?? "[]";
  } catch {
    return "[]";
  }
}

function subscribe(callback: () => void): () => void {
  window.addEventListener(CHANGE_EVENT, callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener(CHANGE_EVENT, callback);
    window.removeEventListener("storage", callback);
  };
}

function parse(raw: string): string[] {
  try {
    const parsed: unknown = JSON.parse(raw);
    if (Array.isArray(parsed)) return parsed.filter((x): x is string => typeof x === "string");
  } catch {
    /* corrupt storage */
  }
  return [];
}

/**
 * علاقه‌مندی‌ها در localStorage نگهداری می‌شوند و با useSyncExternalStore
 * خوانده می‌شوند: بدون setState داخل effect، بدون عدم‌تطابق هیدریشن
 (سرور «[]» می‌بیند و کلاینت پس از hydration همگام می‌شود).
 */
export function WishlistProvider({ children }: { children: React.ReactNode }) {
  const raw = React.useSyncExternalStore(subscribe, readSnapshot, () => "[]");
  const items = React.useMemo(() => parse(raw), [raw]);

  const value = React.useMemo<WishlistValue>(() => {
    const has = (slug: string) => items.includes(slug);
    const toggle = (slug: string) => {
      const next = items.includes(slug) ? items.filter((s) => s !== slug) : [...items, slug];
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
        window.dispatchEvent(new Event(CHANGE_EVENT));
      } catch {
        /* storage may be unavailable */
      }
    };
    return { items, has, toggle, count: items.length };
  }, [items]);

  return <WishlistContext.Provider value={value}>{children}</WishlistContext.Provider>;
}

export function useWishlist(): WishlistValue {
  const ctx = React.useContext(WishlistContext);
  if (!ctx) {
    return { items: [], has: () => false, toggle: () => {}, count: 0 };
  }
  return ctx;
}
