import { Section } from "@/components/primitives/section";
import { Badge } from "@/components/ui/badge";
import type { SectionCopy, Stat } from "@/lib/schema";

import { SectionHeader } from "./section-header";
import type { SectionBaseProps } from "./types";

type StatsSectionProps = SectionBaseProps & {
  copy: SectionCopy;
  stats: Stat[];
  sampleLabel: string;
};

export function StatsSection({
  id,
  tone = "default",
  copy,
  stats,
  sampleLabel,
}: StatsSectionProps) {
  if (stats.length === 0) return null;

  return (
    <Section id={id} tone={tone} size="sm" aria-labelledby={`${id}-heading`}>
      <SectionHeader
        id={`${id}-heading`}
        eyebrow={copy.eyebrow}
        title={copy.title}
        subtitle={copy.subtitle}
      />

      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="relative rounded-xl border border-border bg-card p-5 shadow-sm"
          >
            {stat.sample ? (
              <Badge
                variant="secondary"
                className="absolute top-3 right-3 text-[10px] font-medium"
              >
                {sampleLabel}
              </Badge>
            ) : null}
            <p className="font-heading text-3xl font-bold text-primary sm:text-4xl">{stat.value}</p>
            <p className="mt-1.5 font-heading text-sm font-semibold text-foreground">{stat.label}</p>
            {stat.note ? (
              <p className="mt-1 text-xs text-muted-foreground">{stat.note}</p>
            ) : null}
          </div>
        ))}
      </div>
    </Section>
  );
}
