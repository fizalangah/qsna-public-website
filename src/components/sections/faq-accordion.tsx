"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import type { FaqItem } from "@/data";
import type { Locale } from "@/i18n/config";
export function FaqAccordion({ items, locale }: { items: FaqItem[]; locale: Locale }) {
  return (
    <Accordion defaultValue={["faq-0"]} className="rounded-2xl border border-deep/10 bg-white px-5">
      {items.map((item, index) => (
        <AccordionItem key={item.id} value={`faq-${index}`}>
          <AccordionTrigger className="font-display text-base text-deep hover:no-underline sm:text-lg">
            {item.i18n[locale].question}
          </AccordionTrigger>
          <AccordionContent>
            <p className="leading-relaxed text-muted-foreground">{item.i18n[locale].answer}</p>
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}
