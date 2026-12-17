import { Icon } from "@/components/primitives/icon";
import { Section } from "@/components/primitives/section";
import type { Faq, SectionCopy } from "@/lib/schema";

import { SectionHeader } from "./section-header";
import type { SectionBaseProps } from "./types";

type FaqSectionProps = SectionBaseProps & {
  copy: SectionCopy;
  faqs: Faq[];
};

export function FaqSection({ id, tone = "default", copy, faqs }: FaqSectionProps) {
  if (faqs.length === 0) return null;

  return (
    <Section id={id} tone={tone} aria-labelledby={`${id}-heading`}>
      <SectionHeader
        id={`${id}-heading`}
        eyebrow={copy.eyebrow}
        title={copy.title}
        subtitle={copy.subtitle}
      />

      <div className="mt-8 grid gap-3 lg:grid-cols-2">
        {faqs.map((faq) => (
          <details
            key={faq.question}
            className="group rounded-xl border border-border bg-card p-4 shadow-sm open:border-primary/40"
          >
            <summary className="flex cursor-pointer list-none items-center justify-between gap-3 font-heading text-sm font-semibold text-foreground sm:text-base [&::-webkit-details-marker]:hidden">
              <span>{faq.question}</span>
              <Icon
                name="chevron-right"
                className="h-4 w-4 shrink-0 text-muted-foreground transition-transform group-open:rotate-90"
              />
            </summary>
            <p className="mt-3 border-t border-border/60 pt-3 text-sm leading-relaxed text-muted-foreground">
              {faq.answer}
            </p>
          </details>
        ))}
      </div>
    </Section>
  );
}
