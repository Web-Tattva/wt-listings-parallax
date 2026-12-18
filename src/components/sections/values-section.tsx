import { Icon } from "@/components/primitives/icon";
import { Section } from "@/components/primitives/section";
import type { SectionCopy, Site } from "@/lib/schema";

import { SectionHeader } from "./section-header";
import type { SectionBaseProps } from "./types";

type ValuesSectionProps = SectionBaseProps & {
  copy: SectionCopy;
  values: Site["pages"]["about"]["values"];
};

export function ValuesSection({ id, tone = "default", copy, values }: ValuesSectionProps) {
  if (values.length === 0) return null;

  return (
    <Section id={id} tone={tone} aria-labelledby={`${id}-heading`}>
      <SectionHeader
        id={`${id}-heading`}
        eyebrow={copy.eyebrow}
        title={copy.title}
        subtitle={copy.subtitle}
      />

      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {values.map((val) => (
          <div
            key={val.title}
            className="rounded-xl border border-border bg-card p-5 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent text-accent-foreground">
              <Icon name={val.icon} className="h-5 w-5" />
            </div>
            <h3 className="mt-4 font-heading text-base font-bold text-foreground">{val.title}</h3>
            <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
              {val.description}
            </p>
          </div>
        ))}
      </div>
    </Section>
  );
}
