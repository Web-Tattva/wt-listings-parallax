import { Icon } from "@/components/primitives/icon";
import { Section } from "@/components/primitives/section";
import { SmartLink } from "@/components/primitives/smart-link";
import type { Area, SectionCopy } from "@/lib/schema";

import { SectionHeader } from "./section-header";
import type { SectionBaseProps } from "./types";

type AreasSectionProps = SectionBaseProps & {
  copy: SectionCopy;
  areas: Area[];
  listingCounts: Record<string, number>;
};

export function AreasSection({
  id,
  tone = "default",
  copy,
  areas,
  listingCounts,
}: AreasSectionProps) {
  if (areas.length === 0) return null;

  return (
    <Section id={id} tone={tone} aria-labelledby={`${id}-heading`}>
      <SectionHeader
        id={`${id}-heading`}
        eyebrow={copy.eyebrow}
        title={copy.title}
        subtitle={copy.subtitle}
      />

      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {areas.map((area) => {
          const count = listingCounts[area.slug] ?? 0;
          return (
            <SmartLink
              key={area.slug}
              href={`/listings?area=${area.slug}`}
              className="group flex flex-col justify-between rounded-xl border border-border bg-card p-5 shadow-sm transition-all hover:border-primary hover:shadow-md"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold tracking-wider text-highlight uppercase">
                    {area.zone}
                  </span>
                  <span className="rounded-full bg-secondary px-2.5 py-0.5 text-xs font-medium text-secondary-foreground">
                    {count} {count === 1 ? "tour" : "tours"}
                  </span>
                </div>
                <h3 className="mt-2 font-heading text-lg font-bold text-foreground group-hover:text-primary">
                  {area.name}
                </h3>
                <p className="mt-1.5 text-sm text-muted-foreground">{area.summary}</p>
              </div>

              <div className="mt-4 flex items-center justify-between border-t border-border/70 pt-3 text-xs">
                <span className="font-semibold text-primary">{area.avgPriceLabel}</span>
                <span className="inline-flex items-center gap-1 font-medium text-foreground">
                  Explore
                  <Icon name="arrow-right" className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                </span>
              </div>
            </SmartLink>
          );
        })}
      </div>
    </Section>
  );
}
