// 🧭 App shell: intro, navigation state, native back button and the tab bar.
import { useCallback, useEffect, useRef, useState } from "react";
import { App as CapacitorApp } from "@capacitor/app";

import { BrandHeader } from "./components/header";
import { ErrorBoundary } from "./components/error-boundary";
import { IntroSplash } from "./components/intro-splash";
import { TabBar, type Tab } from "./components/tab-bar";
import { tap } from "./lib/haptics";
import { AccountScreen } from "./screens/account-screen";
import { ArticleScreen, JournalScreen } from "./screens/journal-screen";
import { ContactScreen } from "./screens/contact-screen";
import { ProductScreen } from "./screens/product-screen";
import { ShopScreen } from "./screens/shop-screen";

/** 🗺️ Where the user is: a main tab, a product page, or a journal article. */
type View =
  | { kind: "tab"; tab: Tab }
  | { kind: "product"; slug: string; from: Tab }
  | { kind: "article"; slug: string };

export function App() {
  const [introDone, setIntroDone] = useState(false);
  const [view, setView] = useState<View>({ kind: "tab", tab: "shop" });

  // 🔁 Keep the latest view in a ref so the native back listener never goes stale.
  const viewRef = useRef(view);
  useEffect(() => {
    viewRef.current = view;
  }, [view]);

  const finishIntro = useCallback(() => setIntroDone(true), []);

  const openTab = useCallback((tab: Tab) => {
    tap();
    setView({ kind: "tab", tab });
  }, []);

  useEffect(() => {
    // ⬅️ Android back button: close detail pages first, then leave the app.
    const listener = CapacitorApp.addListener("backButton", () => {
      const current = viewRef.current;
      if (current.kind === "product") setView({ kind: "tab", tab: current.from });
      else if (current.kind === "article") setView({ kind: "tab", tab: "journal" });
      else void CapacitorApp.exitApp();
    });
    return () => {
      void listener.then((handle) => handle.remove());
    };
  }, []);

  const activeTab: Tab = view.kind === "tab" ? view.tab : view.kind === "product" ? view.from : "journal";

  return (
    <div className="app">
      {!introDone && <IntroSplash onDone={finishIntro} />}

      <div className="screen" style={{ paddingBottom: 0 }}>
        <BrandHeader title="نیر‌ی کلاب" subtitle="گالری ساعت" />
      </div>

      <main>
        <ErrorBoundary key={viewKey(view)}>
          {view.kind === "tab" && view.tab === "shop" && (
            <ShopScreen onOpen={(slug) => setView({ kind: "product", slug, from: "shop" })} />
          )}
          {view.kind === "product" && (
            <ProductScreen slug={view.slug} onBack={() => setView({ kind: "tab", tab: view.from })} />
          )}
          {view.kind === "tab" && view.tab === "journal" && (
            <JournalScreen onOpen={(slug) => setView({ kind: "article", slug })} />
          )}
          {view.kind === "article" && (
            <ArticleScreen slug={view.slug} onBack={() => setView({ kind: "tab", tab: "journal" })} />
          )}
          {view.kind === "tab" && view.tab === "contact" && <ContactScreen />}
          {view.kind === "tab" && view.tab === "account" && <AccountScreen />}
        </ErrorBoundary>
      </main>

      <TabBar active={activeTab} onChange={openTab} />
    </div>
  );
}

/** 🔑 Stable key per view, so the error boundary resets when the user navigates. */
function viewKey(view: View): string {
  if (view.kind === "tab") return `tab:${view.tab}`;
  if (view.kind === "product") return `product:${view.slug}`;
  return `article:${view.slug}`;
}
