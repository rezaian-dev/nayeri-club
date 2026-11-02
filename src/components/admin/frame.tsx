"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useTheme } from "next-themes";
import { Avatar, Badge, Breadcrumb, Button, Drawer, Dropdown, Menu, Tooltip } from "antd";
import {
  BellOutlined,
  LogoutOutlined,
  MenuOutlined,
  MoonOutlined,
  SunOutlined,
  UserOutlined,
} from "@ant-design/icons";

import { LogoMark } from "@/components/layout/logo";
import { useMounted } from "@/components/watch/watch";
import { adminNav, adminRoutes, crumbItems, type AdminRoute } from "./nav";

function isActive(pathname: string, href: AdminRoute) {
  return href === "/admin" ? pathname === "/admin" : pathname.startsWith(href);
}

function SideMenu({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname();
  const router = useRouter();
  const selected = adminRoutes.filter((r) => isActive(pathname, r));
  return (
    <Menu
      mode="inline"
      selectedKeys={selected.slice(-1)}
      onClick={({ key }) => {
        router.push(key as AdminRoute);
        onNavigate?.();
      }}
      items={adminNav.map((item) => ({ key: item.href, icon: item.icon, label: item.label }))}
      className="!border-0"
    />
  );
}

function Brand() {
  return (
    <Link href="/" className="group flex items-center gap-3 px-2">
      <LogoMark className="size-10 shrink-0 transition-transform duration-500 group-hover:rotate-6" />
      <span className="leading-tight">
        <span className="block font-latin text-[13px] tracking-[0.28em]">NAYERI</span>
        <span className="block text-[11px] text-muted-foreground">پنل مدیریت گالری</span>
      </span>
    </Link>
  );
}

function ThemeButton() {
  const { resolvedTheme, setTheme } = useTheme();
  const mounted = useMounted();
  const dark = mounted && resolvedTheme === "dark";
  return (
    <Tooltip title={dark ? "حالت روشن" : "حالت تیره"}>
      <Button
        shape="circle"
        type="text"
        aria-label="تغییر تم"
        icon={dark ? <SunOutlined /> : <MoonOutlined />}
        onClick={() => setTheme(dark ? "light" : "dark")}
      />
    </Tooltip>
  );
}

/**
 * Admin chrome: a fixed sidebar on desktop, a drawer on smaller screens, and a
 * glass header carrying the breadcrumb trail. Pure CSS breakpoints — the
 * sidebar is in the markup on every size, so nothing shifts on hydration.
 */
export function AdminFrame({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [drawerOpen, setDrawerOpen] = React.useState(false);

  const account = {
    items: [
      { key: "profile", icon: <UserOutlined />, label: "پروفایل مدیر" },
      { type: "divider" as const },
      { key: "logout", icon: <LogoutOutlined />, label: "خروج از پنل", danger: true },
    ],
  };

  return (
    <div className="mx-auto flex w-full max-w-[1480px] gap-5 px-3 py-3 sm:px-5 sm:py-5">
      {/* sidebar — desktop */}
      <aside className="sticky top-5 hidden h-[calc(100dvh-2.5rem)] w-60 shrink-0 flex-col gap-6 rounded-[22px] border border-border bg-card/70 p-4 backdrop-blur-xl lg:flex">
        <Brand />
        <div className="flex-1 overflow-y-auto">
          <SideMenu />
        </div>
        <div className="rounded-2xl border border-border bg-background/60 p-3 text-[12px] text-muted-foreground">
          <p className="font-medium text-foreground">وضعیت سیستم</p>
          <p className="mt-1 flex items-center gap-2">
            <span className="size-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_1px_rgba(52,211,153,0.7)]" />
            همه‌ی سرویس‌ها فعال‌اند
          </p>
        </div>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col gap-5">
        {/* header */}
        <header className="sticky top-3 z-20 flex items-center gap-2 rounded-2xl border border-border bg-card/75 px-2.5 py-2 shadow-[0_18px_40px_-28px_rgba(0,0,0,0.6)] backdrop-blur-xl sm:top-5 sm:gap-3 sm:px-3">
          <Button
            type="text"
            className="lg:hidden"
            aria-label="باز کردن منو"
            icon={<MenuOutlined />}
            onClick={() => setDrawerOpen(true)}
          />
          <div className="min-w-0 flex-1 overflow-hidden">
            <Breadcrumb items={crumbItems(pathname)} className="[&_.ant-breadcrumb-link]:text-[13px]" />
          </div>
          <ThemeButton />
          <Badge count={3} size="small" offset={[-4, 4]}>
            <Button type="text" shape="circle" aria-label="اعلان‌ها" icon={<BellOutlined />} />
          </Badge>
          <Dropdown
            menu={{
              items: account.items,
              onClick: ({ key }) => key === "logout" && router.push("/"),
            }}
            trigger={["click"]}
          >
            <button type="button" aria-label="حساب مدیر" className="rounded-xl outline-hidden ring-offset-2 focus-visible:ring-2 focus-visible:ring-ring">
              <Avatar size={34} className="bg-[linear-gradient(120deg,var(--iris),var(--aqua))]" icon={<UserOutlined />} />
            </button>
          </Dropdown>
        </header>

        <main className="min-w-0">{children}</main>
      </div>

      <Drawer
        placement="right"
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        size={280}
        title={<Brand />}
        styles={{ body: { padding: 12 } }}
      >
        <SideMenu onNavigate={() => setDrawerOpen(false)} />
      </Drawer>
    </div>
  );
}
