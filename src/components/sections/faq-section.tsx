import Link from "next/link";
import { MessageCircleQuestion } from "lucide-react";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Reveal, SplitWords } from "@/components/motion/primitives";
import { SectionHeading } from "@/components/sections/section-heading";
import { faqs } from "@/lib/data/content";

export function FaqSection() {
  return (
    <section className="relative mx-auto max-w-6xl px-5 py-16 sm:px-8 lg:py-24">
      <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionHeading
            eyebrow="پرسش‌های متداول"
            title={
              <>
                <SplitWords text="چیزهایی که" />{" "}
                <SplitWords text="باید بدانید" />
              </>
            }
            description="اگر پاسخ پرسش‌تان اینجا نبود، تیمِ گالری در ساعات کاری پاسخ می‌دهد؛ معمولاً در کمتر از یک ساعت."
            className="sm:flex-col sm:items-start"
            action={
              <Button asChild variant="glass" className="mt-1">
                <Link href="/contact">
                  <MessageCircleQuestion className="size-4 text-iris" />
                  پرسشِ دیگری دارم
                </Link>
              </Button>
            }
          />
        </div>

        <Reveal delay={0.1}>
          <Accordion type="single" collapsible defaultValue="item-0" className="space-y-2.5">
            {faqs.map((faq, i) => (
              <AccordionItem key={faq.q} value={`item-${i}`}>
                <AccordionTrigger>{faq.q}</AccordionTrigger>
                <AccordionContent>{faq.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Reveal>
      </div>
    </section>
  );
}
