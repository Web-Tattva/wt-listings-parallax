import { Icon } from "@/components/primitives/icon";
import { Section } from "@/components/primitives/section";
import type { ProcessStep, SectionCopy } from "@/lib/schema";

import { SectionHeader } from "./section-header";
import type { SectionBaseProps } from "./types";

type ProcessStepsSectionProps = SectionBaseProps & {
  copy: SectionCopy;
  steps: ProcessStep[];
};

export function ProcessStepsSection({
  id,
  tone = "default",
  copy,
  steps,
}: ProcessStepsSectionProps) {
  if (steps.length === 0) return null;

  return (
    <Section id={id} tone={tone} aria-labelledby={`${id}-heading`}>
      <SectionHeader
        id={`${id}-heading`}
        eyebrow={copy.eyebrow}
        title={copy.title}
        subtitle={copy.subtitle}
      />

      <ol className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {steps.map((item) => (
          <li
            key={item.step}
            className="flex flex-col rounded-xl border border-border bg-card p-5 shadow-sm"
          >
            <div className="flex items-center justify-between">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent text-accent-foreground">
                <Icon name={item.icon} className="h-5 w-5" />
              </div>
              <span className="font-heading text-xs font-bold tracking-widest text-muted-foreground uppercase">
                {item.step}
              </span>
            </div>
            <h3 className="mt-4 font-heading text-base font-bold text-foreground">{item.title}</h3>
            <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
              {item.description}
            </p>
          </li>
        ))}
      </ol>
    </Section>
  );
}
