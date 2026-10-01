import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Vazirmatn } from "next/font/google";
import "./globals.css";

import { MotionProvider } from "@/components/providers/motion-provider";
import { GlassLight } from "@/components/decor/glass-light";
import { ThemeProvider } from "@/components/providers/theme-provider";
import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";

const vazirmatn = Vazirmatn({
  subsets: ["arabic", "latin"],
  variable: "--font-vazirmatn",
  display: "swap",
});

const latinSerif = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-latin",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://nayeri.watch"),
  title: {
    default: "گالری ساعت نیر‌ی | NAYERI — زمان، ساخته‌ی دست",
    template: "%s | گالری ساعت نیر‌ی",
  },
  description:
    "گالری ساعت نیر‌ی از سال ۱۳۵۲: ساعت‌های مکانیکی با قاب‌های دست‌ساز، حرکت‌های تنظیم‌شده و پنج سال گارانتی بین‌المللی. مجموعه‌ی ۱۴۰۵ را ببینید.",
  keywords: [
    "ساعت نیر‌ی",
    "گالری ساعت",
    "ساعت مکانیکی",
    "NAYERI",
    "Nayeri watch",
    "ساعت لوکس ایرانی",
  ],
  authors: [{ name: "Nayeri Watch Gallery" }],
  openGraph: {
    type: "website",
    locale: "fa_IR",
    title: "گالری ساعت نیر‌ی | NAYERI",
    description:
      "پنجاه سال وسواس روی مچ شما — ساعت‌های مکانیکی نیر‌ی، ساخته‌شده در تهران.",
    siteName: "NAYERI",
  },
  twitter: {
    card: "summary_large_image",
    title: "گالری ساعت نیر‌ی | NAYERI",
    description: "ساعت‌های مکانیکی نیر‌ی — زمان، ساخته‌ی دست.",
  },
  applicationName: "NAYERI",
  category: "shopping",
  icons: {
    icon: [{ url: "/icon.svg", type: "image/svg+xml" }],
    apple: [{ url: "/apple-icon.png", sizes: "180x180", type: "image/png" }],
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f4f5f8" },
    { media: "(prefers-color-scheme: dark)", color: "#06070b" },
  ],
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="fa"
      dir="rtl"
      suppressHydrationWarning
      className={`${vazirmatn.variable} ${latinSerif.variable}`}
    >
      <body className="relative min-h-dvh antialiased">
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          <MotionProvider>
            <TooltipProvider delayDuration={200}>
              {children}
              <Toaster />
            </TooltipProvider>
            <GlassLight />
          </MotionProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
