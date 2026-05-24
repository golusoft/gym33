"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { SectionHeading } from "@/components/shared/section-heading";
import { faqs } from "@/lib/data";

export function FAQ() {
  return (
    <section className="relative py-24 md:py-32">
      <div className="container max-w-4xl">
        <SectionHeading
          kicker="Questions, Answered"
          title={
            <>
              Everything You{" "}
              <span className="text-gradient-fire">Want To Know.</span>
            </>
          }
          subtitle="Quick answers. Honest information. No fitness gimmicks."
        />

        <Accordion type="single" collapsible className="mt-12 space-y-3">
          {faqs.map((f, i) => (
            <AccordionItem key={i} value={`item-${i}`}>
              <AccordionTrigger>{f.q}</AccordionTrigger>
              <AccordionContent>{f.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
