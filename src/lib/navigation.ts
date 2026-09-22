import type { Route } from "next";
import {
  House,
  Layers,
  BookOpen,
  Sparkles,
  MessageCircle,
} from "lucide-react";

export type NavItem = {
  href: Route;
  label: string;
  short: string;
  description: string;
  Icon: typeof House;
};

export const navItems: NavItem[] = [
  {
    href: "/",
    label: "خانه",
    short: "خانه",
    description: "روایتِ زمان",
    Icon: House,
  },
  {
    href: "/collections",
    label: "مجموعه",
    short: "مجموعه",
    description: "هشت قطعه‌ی برگزیده",
    Icon: Layers,
  },
  {
    href: "/journal",
    label: "ژورنال",
    short: "ژورنال",
    description: "یادداشت‌های کارگاه",
    Icon: BookOpen,
  },
  {
    href: "/about",
    label: "درباره ما",
    short: "درباره",
    description: "پنجاه سال وسواس",
    Icon: Sparkles,
  },
  {
    href: "/contact",
    label: "تماس",
    short: "تماس",
    description: "رزرو بازدید گالری",
    Icon: MessageCircle,
  },
];
