import { HeavyEffect } from "@/components/motion/heavy-effect";
import { Icon } from "@/components/primitives/icon";
import { Image } from "@/components/primitives/image";
import { Section } from "@/components/primitives/section";
import { SmartLink } from "@/components/primitives/smart-link";
import { Badge } from "@/components/ui/badge";
import { listingPath } from "@/lib/paths";
import type { ParallaxChapter, Site } from "@/lib/schema";

import { SectionHeader } from "./section-header";
import type { SectionBaseProps } from "./types";

type ParallaxStorySectionProps = SectionBaseProps & {
  copy: Site["blocks"]["parallaxStory"];
};

function StaticParallaxPoster({ chapters }: { chapters: ParallaxChapter[] }) {
  return (
    <div className="space-y-12 lg:space-y-16">
      {chapters.map((chapter, idx) => {
        const reversed = idx % 2 === 1;
        return (
          <article
            key={chapter.id}
            className="grid items-center gap-8 rounded-2xl border border-border bg-card p-5 shadow-md sm:p-8 lg:grid-cols-[1.25fr_1fr] lg:gap-12"
          >
            <div
              className={
                reversed
                  ? "relative h-80 overflow-hidden rounded-xl bg-muted sm:h-[26rem] lg:order-2"
                  : "relative h-80 overflow-hidden rounded-xl bg-muted sm:h-[26rem]"
              }
            >
              <Image
                image={chapter.layers.backdrop}
                sizes="(max-width: 1024px) 100vw, 55vw"
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-black/25" />

              <div className="absolute top-6 right-5 w-[44%] overflow-hidden rounded-lg border-2 border-background/90 shadow-lg sm:right-7 sm:w-[40%]">
                <Image
                  image={chapter.layers.midground}
                  sizes="(max-width: 1024px) 44vw, 22vw"
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>

              <div className="absolute bottom-5 left-5 w-[48%] overflow-hidden rounded-lg border-2 border-background/95 shadow-lg sm:bottom-7 sm:left-7 sm:w-[44%]">
                <Image
                  image={chapter.layers.foreground}
                  sizes="(max-width: 1024px) 48vw, 24vw"
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>

              <div className="absolute right-6 bottom-6 hidden w-28 overflow-hidden rounded-lg border-2 border-background shadow-md sm:block">
                <Image
                  image={chapter.layers.detail}
                  sizes="112px"
                  className="aspect-square w-full object-cover"
                />
              </div>

              <div className="absolute top-4 left-4 z-10">
                <Badge className="bg-background/92 text-foreground shadow-sm">
                  {chapter.region}
                </Badge>
              </div>
            </div>

            <div className={reversed ? "lg:order-1" : undefined}>
              <p className="text-xs font-semibold tracking-[0.18em] text-highlight uppercase">
                {chapter.tag}
              </p>
              <h3 className="mt-2 font-heading text-2xl font-bold text-foreground sm:text-3xl">
                {chapter.title}
              </h3>
              <p className="mt-3 text-base leading-relaxed text-muted-foreground">
                {chapter.summary}
              </p>
              <div className="mt-6">
                <SmartLink
                  href={listingPath(chapter.listingSlug)}
                  className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground shadow-sm transition-opacity hover:opacity-90"
                >
                  <span>{chapter.ctaLabel}</span>
                  <Icon name="arrow-right" className="h-4 w-4" />
                </SmartLink>
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}

/**
 * Signature moment: Parallax destination scenes (4 WebP layers scrubbed by GSAP ScrollTrigger)
 * leading into featured packages and day-wise itineraries.
 */
export function ParallaxStorySection({ id, tone = "default", copy }: ParallaxStorySectionProps) {
  if (copy.chapters.length === 0) return null;

  return (
    <Section id={id} tone={tone} aria-labelledby={`${id}-heading`}>
      <SectionHeader
        id={`${id}-heading`}
        eyebrow={copy.eyebrow}
        title={copy.title}
        subtitle={copy.subtitle}
      />

      <div className="mt-10">
        <HeavyEffect
          effect="parallaxStory"
          replacePoster
          deferMs={1500}
          props={{ chapters: copy.chapters }}
          poster={<StaticParallaxPoster chapters={copy.chapters} />}
        />
      </div>
    </Section>
  );
}
