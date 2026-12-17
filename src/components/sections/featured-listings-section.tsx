import { ListingCard } from "@/components/features/listing-card";
import { Icon } from "@/components/primitives/icon";
import { Section } from "@/components/primitives/section";
import { SmartLink } from "@/components/primitives/smart-link";
import { Button } from "@/components/ui/button";
import type { Listing, SectionCopy, UiStrings } from "@/lib/schema";

import { SectionHeader } from "./section-header";
import type { SectionBaseProps } from "./types";

type FeaturedListingsSectionProps = SectionBaseProps & {
  copy: SectionCopy;
  listings: Listing[];
  ui: UiStrings["listing"];
  viewDetailsLabel: string;
  viewAll?: { label: string; href: string };
  businessName: string;
};

export function FeaturedListingsSection({
  id,
  tone = "default",
  copy,
  listings,
  ui,
  viewDetailsLabel,
  viewAll,
  businessName,
}: FeaturedListingsSectionProps) {
  if (listings.length === 0) return null;

  return (
    <Section id={id} tone={tone} aria-labelledby={`${id}-heading`}>
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <SectionHeader
          id={`${id}-heading`}
          eyebrow={copy.eyebrow}
          title={copy.title}
          subtitle={copy.subtitle}
        />
        {viewAll ? (
          <Button asChild variant="outline" className="self-start sm:self-auto">
            <SmartLink href={viewAll.href}>
              <span>{viewAll.label}</span>
              <Icon name="arrow-right" className="h-4 w-4" />
            </SmartLink>
          </Button>
        ) : null}
      </div>

      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {listings.map((item) => (
          <ListingCard
            key={item.slug}
            listing={item}
            ui={ui}
            viewDetailsLabel={viewDetailsLabel}
            businessName={businessName}
          />
        ))}
      </div>
    </Section>
  );
}
