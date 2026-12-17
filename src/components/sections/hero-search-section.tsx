import { HeroSearchBar } from "@/components/features/hero-search-bar";
import { Icon } from "@/components/primitives/icon";
import { Image } from "@/components/primitives/image";
import { Section } from "@/components/primitives/section";
import { SmartLink } from "@/components/primitives/smart-link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import type { Area, Site } from "@/lib/schema";

import type { SectionBaseProps } from "./types";

type HeroSearchSectionProps = SectionBaseProps & {
  hero: Site["pages"]["home"]["hero"];
  areas: Area[];
  purposes: string[];
  searchCopy: Site["ui"]["search"];
  budgetRanges: Site["ui"]["filters"]["budgetRanges"];
};

export function HeroSearchSection({
  id,
  hero,
  areas,
  purposes,
  searchCopy,
  budgetRanges,
}: HeroSearchSectionProps) {
  return (
    <Section id={id} size="sm" className="relative overflow-hidden bg-foreground pt-10 pb-14 text-background sm:pt-14 sm:pb-16">
      <div className="pointer-events-none absolute inset-0">
        <Image
          image={hero.image}
          preload
          noPlaceholder
          fetchPriority="high"
          sizes="100vw"
          className="h-full w-full object-cover opacity-45"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/65 via-black/50 to-black/75" />
      </div>

      <div className="relative z-10 space-y-8">
        <div className="max-w-3xl space-y-4">
          <p className="text-xs font-semibold tracking-[0.2em] text-amber-300 uppercase">
            {hero.eyebrow}
          </p>
          <h1 className="font-heading text-3xl leading-[1.08] font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
            {hero.title}
          </h1>
          <p className="max-w-2xl text-base leading-relaxed text-white/90 sm:text-lg">
            {hero.subtitle}
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <Button asChild size="lg" className="h-11 px-6">
              <SmartLink href={hero.primaryCta.href}>
                <span>{hero.primaryCta.label}</span>
                <Icon name="arrow-right" className="h-4 w-4" />
              </SmartLink>
            </Button>
            {hero.secondaryCta ? (
              <Button
                asChild
                size="lg"
                variant="outline"
                className="h-11 border-white/40 bg-white/10 px-6 text-white hover:bg-white/20 hover:text-white"
              >
                <SmartLink href={hero.secondaryCta.href}>{hero.secondaryCta.label}</SmartLink>
              </Button>
            ) : null}
          </div>

          {hero.badges && hero.badges.length > 0 ? (
            <div className="flex flex-wrap gap-2 pt-2">
              {hero.badges.map((badge) => (
                <Badge
                  key={badge}
                  variant="secondary"
                  className="border-white/20 bg-white/15 text-xs font-medium text-white"
                >
                  {badge}
                </Badge>
              ))}
            </div>
          ) : null}
        </div>

        <HeroSearchBar
          areas={areas}
          purposes={purposes}
          searchCopy={searchCopy}
          budgetRanges={budgetRanges}
        />
      </div>
    </Section>
  );
}
