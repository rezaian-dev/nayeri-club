import type * as React from "react";
import type { Route } from "next";
import Link from "next/link";
import {
  AppstoreOutlined,
  DashboardOutlined,
  MessageOutlined,
  ReadOutlined,
  SettingOutlined,
  ShoppingOutlined,
} from "@ant-design/icons";

/** Literal routes keep `next/link` and `router.push` typed-routes happy. */
export const adminRoutes = [
  "/admin",
  "/admin/products",
  "/admin/orders",
  "/admin/messages",
  "/admin/journal",
  "/admin/settings",
] as const satisfies readonly Route[];

export type AdminRoute = (typeof adminRoutes)[number];

export type AdminNavItem = {
  href: AdminRoute;
  label: string;
  icon: React.ReactNode;
};

export const adminNav: AdminNavItem[] = [
  { href: "/admin", label: "داشبورد", icon: <DashboardOutlined /> },
  { href: "/admin/products", label: "محصولات", icon: <AppstoreOutlined /> },
  { href: "/admin/orders", label: "سفارش‌ها", icon: <ShoppingOutlined /> },
  { href: "/admin/messages", label: "پیام‌ها", icon: <MessageOutlined /> },
  { href: "/admin/journal", label: "ژورنال", icon: <ReadOutlined /> },
  { href: "/admin/settings", label: "تنظیمات", icon: <SettingOutlined /> },
];

/** Breadcrumb trail for any admin path. */
export function crumbsFor(pathname: string): { href?: AdminRoute; label: string }[] {
  const root = { href: "/admin" as const, label: "پنل مدیریت" };
  const current = adminNav.find((item) => item.href === pathname);
  if (!current || current.href === "/admin") return [root, { label: current?.label ?? "داشبورد" }];
  return [root, { href: current.href, label: current.label }];
}

/** Breadcrumb items for Ant Design's Breadcrumb, with router-free links. */
export function crumbItems(pathname: string) {
  return crumbsFor(pathname).map((crumb) => ({
    title: crumb.href ? (
      <Link href={crumb.href} className="text-inherit">
        {crumb.label}
      </Link>
    ) : (
      <span className="font-medium text-foreground">{crumb.label}</span>
    ),
  }));
}
