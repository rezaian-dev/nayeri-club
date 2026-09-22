import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/** Persian digits helper */
const faDigits = ["۰", "۱", "۲", "۳", "۴", "۵", "۶", "۷", "۸", "۹"];
export function toFa(value: string | number) {
  return String(value).replace(/\d/g, (d) => faDigits[Number(d)]);
}

/** Persian price with proper thousands separator (٬) */
export function formatPrice(value: number) {
  return new Intl.NumberFormat("fa-IR").format(value);
}

export function pad(value: number) {
  return value.toString().padStart(2, "0");
}
