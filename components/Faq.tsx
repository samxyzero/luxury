"use client";

import { Collapsible, CollapsibleGroup } from "@astryxdesign/core/Collapsible";
import type { FaqItem } from "@/types/content";

/**
 * The questions people ask before they visit, one open at a time (Astryx
 * Collapsible group), the first open on arrival so the section never reads as
 * a wall of closed rows.
 */
export default function Faq({ faqs }: { faqs: FaqItem[] }) {
  if (faqs.length === 0) return null;

  return (
    <section id="faq" aria-labelledby="faq-title" className="border-t border-rule bg-paper-2">
      <section className="frame section-gap grid gap-12 lg:grid-cols-12 lg:gap-8">
        <h2 id="faq-title" className="lg:col-span-4">
          Questions, answered
        </h2>
        <section className="border-t border-accent lg:col-span-7 lg:col-start-6">
          <CollapsibleGroup type="single" defaultValue={faqs[0].id} hasDividers density="spacious">
            {faqs.map((faq) => (
              <Collapsible
                key={faq.id}
                value={faq.id}
                trigger={<strong className="font-display text-xl font-normal text-ink">{faq.question}</strong>}
              >
                <p className="max-w-prose pb-2 text-ink-2">{faq.answer}</p>
              </Collapsible>
            ))}
          </CollapsibleGroup>
        </section>
      </section>
    </section>
  );
}
