import { Icon } from "@/components/primitives/icon";
import { Section } from "@/components/primitives/section";
import type { SectionCopy, TrustBadge } from "@/lib/schema";

import { SectionHeader } from "./section-header";
import type { SectionBaseProps } from "./types";

type TrustBadgesSectionProps = SectionBaseProps & {
  copy: SectionCopy;
  badges: TrustBadge[];
};

export function TrustBadgesSection({
  id,
  tone = "default",
  copy,
  badges,
}: TrustBadgesSectionProps) {
  if (badges.length === 0) return null;

  return (
    <Section id={id} tone={tone} size="sm" aria-labelledby={`${id}-heading`}>
      <SectionHeader
        id={`${id}-heading`}
        eyebrow={copy.eyebrow}
        title={copy.title}
        subtitle={copy.subtitle}
      />

      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {badges.map((badge) => (
          <div
            key={badge.title}
            className="flex items-start gap-3.5 rounded-xl border border-border bg-card p-4 shadow-sm"
          >
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-accent text-accent-foreground">
              <Icon name={badge.icon} className="h-5 w-5" />
            </div>
            <div>
              <h3 className="font-heading text-sm font-bold text-foreground">{badge.title}</h3>
              <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{badge.text}</p>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}
