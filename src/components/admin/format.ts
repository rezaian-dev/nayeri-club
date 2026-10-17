import type { OrderStatus, ProductStatus } from "@/lib/data/admin";
import { toFa } from "@/lib/utils";

/** Deterministic number formatting (same output on server and client). */
export const fmtNumber = (n: number, digits = 0) =>
  toFa(n.toLocaleString("en-US", { maximumFractionDigits: digits, minimumFractionDigits: digits }));

/** Order / revenue values are stored in toman; show them in millions. */
export const fmtMillion = (toman: number) => `${fmtNumber(toman / 1_000_000, 1)} م`;

export const fmtToman = (toman: number) => `${fmtNumber(toman)} تومان`;

export const orderTone: Record<OrderStatus, string> = {
  pending: "warning",
  paid: "processing",
  shipped: "purple",
  delivered: "success",
  canceled: "error",
};

export const productTone: Record<ProductStatus, string> = {
  active: "success",
  draft: "default",
  archived: "default",
};
