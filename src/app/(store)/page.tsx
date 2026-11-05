import type { Metadata } from "next";

import { Hero } from "@/components/sections/hero";
import { EditorialFeature } from "@/components/sections/editorial-feature";
import { FeaturedCollections } from "@/components/sections/featured-collections";
import { Anatomy } from "@/components/sections/anatomy";
import { Atelier } from "@/components/sections/atelier";
import { Testimonials } from "@/components/sections/testimonials";
import { JournalTeaser } from "@/components/sections/journal-teaser";
import { FaqSection } from "@/components/sections/faq-section";
import { CtaBand } from "@/components/sections/cta-band";
import { SectionBand } from "@/components/sections/section-heading";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
  title: "گالری ساعت نیر‌ی | زمان، ساخته‌ی دست",
  description:
    "گالری ساعت نیر‌ی از ۱۳۵۲، ساعت‌های مکانیکی دست‌ساز با قاب‌های پرداخت‌شده، حرکت‌های تنظیم‌شده در شش موقعیت و پنج سال گارانتی بین‌المللی.",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Store",
  name: "گالری ساعت نیر‌ی",
  alternateName: "NAYERI Watch Gallery",
  url: "https://nayeri.watch",
  telephone: "+982122600000",
  email: "hello@nayeri.watch",
  priceRange: "$$$",
  address: {
    "@type": "PostalAddress",
    streetAddress: "خیابان فرشته، پلاک ۲۴",
    addressLocality: "تهران",
    addressCountry: "IR",
  },
  openingHours: "Sa-Th 11:00-20:00",
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Hero />
      <EditorialFeature />
      <SectionBand>
        <FeaturedCollections />
      </SectionBand>
      <SectionBand>
        <Anatomy />
      </SectionBand>
      <Atelier />
      <SectionBand>
        <Testimonials />
      </SectionBand>
      <SectionBand>
        <JournalTeaser />
      </SectionBand>
      <SectionBand>
        <FaqSection />
      </SectionBand>
      <CtaBand />
    </>
  );
}
