import { WishlistProvider } from "@/components/providers/wishlist-provider";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { MobileDock } from "@/components/layout/mobile-dock";
import { ScrollProgress } from "@/components/motion/primitives";
import { IntroSplash } from "@/components/layout/intro-splash";
import { PageBackdrop } from "@/components/decor/page-backdrop";

/**
 * Public storefront shell. Everything that belongs to the visitor-facing site
 * lives here — the ambient backdrop, the header, the footer and the mobile
 * dock. The admin panel has its own shell so it never renders the storefront
 * chrome (and never flashes it while navigating between the two).
 */
export default function SiteLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <WishlistProvider>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:right-4 focus:top-4 focus:z-[70] focus:rounded-xl focus:bg-card focus:px-5 focus:py-3 focus:text-sm focus:shadow-xl"
      >
        رفتن به محتوای اصلی
      </a>
      <PageBackdrop />
      <IntroSplash />
      <ScrollProgress />
      <Header />
      <main id="main" className="relative z-10 pb-32 lg:pb-0">
        {children}
      </main>
      <Footer />
      <MobileDock />
    </WishlistProvider>
  );
}
