"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import SectionBackdrop from "@/components/site/section-backdrop";
import GradientOrbs from "@/components/site/gradient-orbs";
import { faqs } from "@/lib/content/site";
import { Minus, Plus } from "lucide-react";

/** Clean FAQ accordion - layered photo + color wash backdrop */
export default function FaqBlock() {
  return (
    <section className="relative isolate overflow-hidden border-t border-border bg-[var(--color-sand-50)] py-14 sm:py-20">
      <SectionBackdrop preset="coast" />
      <GradientOrbs variant="sand" />
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-8 lg:px-12">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <p className="text-xs tracking-[0.2em] text-[var(--color-driftwood)] uppercase">
              Common questions
            </p>
            <h2 className="mt-3 font-display text-3xl text-primary sm:text-4xl">
              FAQ
            </h2>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted-foreground">
              Custom homes, homes for sale, lots, and building on land you own
              in Corpus Christi, Rockport, and Portland.
            </p>
          </div>

          <div className="lg:col-span-8">
            <Accordion className="w-full">
              {faqs.map((faq, index) => (
                <AccordionItem
                  key={faq.q}
                  value={`item-${index}`}
                  className="border-b border-border first:border-t-0"
                >
                  <AccordionTrigger className="group/accordion-trigger gap-4 rounded-none border-0 py-5 text-left text-base font-medium text-foreground hover:no-underline focus-visible:ring-0 **:data-[slot=accordion-trigger-icon]:hidden">
                    <span className="flex-1 pr-2 leading-snug">{faq.q}</span>
                    <Plus className="size-4 shrink-0 text-muted-foreground group-aria-expanded/accordion-trigger:hidden" />
                    <Minus className="hidden size-4 shrink-0 text-muted-foreground group-aria-expanded/accordion-trigger:inline" />
                  </AccordionTrigger>
                  <AccordionContent className="pb-5 text-[15px] leading-relaxed text-muted-foreground">
                    {faq.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </div>
    </section>
  );
}
