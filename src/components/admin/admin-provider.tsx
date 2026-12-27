"use client";

import * as React from "react";
import { useTheme } from "next-themes";
import { App, ConfigProvider, theme as antTheme } from "antd";
import faIR from "antd/locale/fa_IR";

/**
 * Ant Design provider for the admin. Mirrors the storefront tokens (iris /
 * aqua / orchid) and follows the site theme, so the admin feels like part of
 * the same house — not a separate product bolted on.
 */
export function AdminProvider({ children }: { children: React.ReactNode }) {
  const { resolvedTheme } = useTheme();
  const dark = resolvedTheme === "dark";

  return (
    <ConfigProvider
      direction="rtl"
      locale={faIR}
      theme={{
        algorithm: dark ? antTheme.darkAlgorithm : antTheme.defaultAlgorithm,
        token: {
          colorPrimary: dark ? "#8b7dff" : "#4a3ddb",
          colorInfo: dark ? "#8b7dff" : "#4a3ddb",
          colorLink: dark ? "#8b7dff" : "#4a3ddb",
          colorSuccess: dark ? "#34d399" : "#0b8f6a",
          colorWarning: dark ? "#fbbf24" : "#b7770a",
          colorError: dark ? "#fb7185" : "#d9364f",
          borderRadius: 10,
          borderRadiusLG: 14,
          borderRadiusSM: 8,
          fontFamily: "var(--font-body), system-ui, sans-serif",
          fontSize: 13,
          colorBgLayout: "transparent",
          colorBgContainer: dark ? "rgba(18, 20, 34, 0.7)" : "rgba(255, 255, 255, 0.78)",
          colorBgElevated: dark ? "rgba(22, 24, 40, 0.96)" : "rgba(255, 255, 255, 0.98)",
          colorBorderSecondary: dark ? "rgba(255,255,255,0.08)" : "rgba(11,14,26,0.08)",
          controlHeight: 38,
          controlHeightLG: 44,
        },
        components: {
          Card: { headerFontSize: 14, paddingLG: 20 },
          Table: { headerBg: "transparent", headerSplitColor: "transparent", rowHoverBg: dark ? "rgba(139,125,255,0.07)" : "rgba(74,61,219,0.05)" },
          Menu: { itemBg: "transparent", subMenuItemBg: "transparent", itemSelectedBg: dark ? "rgba(139,125,255,0.16)" : "rgba(74,61,219,0.10)", itemSelectedColor: dark ? "#c9c2ff" : "#3427b8", itemBorderRadius: 12 },
          Segmented: { trackBg: dark ? "rgba(255,255,255,0.05)" : "rgba(11,14,26,0.05)" },
        },
      }}
    >
      <App>{children}</App>
    </ConfigProvider>
  );
}
