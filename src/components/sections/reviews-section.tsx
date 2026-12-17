import { Icon } from "@/components/primitives/icon";
import { Section } from "@/components/primitives/section";
import { Badge } from "@/components/ui/badge";
import type { SectionCopy, Testimonial } from "@/lib/schema";

import { SectionHeader } from "./section-header";
import type { SectionBaseProps } from "./types";

type ReviewsSectionProps = SectionBaseProps & {
  copy: SectionCopy;
  reviews: Testimonial[];
  areaNames: Record<string, string>;
  sampleLabel: string;
};

export function ReviewsSection({
  id,
  tone = "default",
  copy,
  reviews,
  areaNames,
  sampleLabel,
}: ReviewsSectionProps) {
  if (reviews.length === 0) return null;

  return (
    <Section id={id} tone={tone} aria-labelledby={`${id}-heading`}>
      <SectionHeader
        id={`${id}-heading`}
        eyebrow={copy.eyebrow}
        title={copy.title}
        subtitle={copy.subtitle}
      />

      <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {reviews.map((review) => (
          <blockquote
            key={`${review.name}-${review.quote.slice(0, 20)}`}
            className="flex flex-col justify-between rounded-xl border border-border bg-card p-5 shadow-sm"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <div
                  role="img"
                  className="flex items-center gap-0.5 text-amber-500"
                  aria-label={`${review.rating} out of 5 stars`}
                >
                  {Array.from({ length: review.rating }).map((_, i) => (
                    <Icon key={i} name="star" className="h-4 w-4 fill-current" />
                  ))}
                </div>
                {review.sample ? (
                  <Badge variant="secondary" className="text-[10px]">
                    {sampleLabel}
                  </Badge>
                ) : null}
              </div>

              <p className="mt-3 text-sm leading-relaxed text-foreground">“{review.quote}”</p>
            </div>

            <footer className="mt-4 border-t border-border/70 pt-3 text-xs">
              <p className="font-heading font-bold text-foreground">{review.name}</p>
              <p className="text-muted-foreground">
                {[review.role, review.areaSlug ? areaNames[review.areaSlug] : undefined]
                  .filter(Boolean)
                  .join(" · ")}
              </p>
            </footer>
          </blockquote>
        ))}
      </div>
    </Section>
  );
}
