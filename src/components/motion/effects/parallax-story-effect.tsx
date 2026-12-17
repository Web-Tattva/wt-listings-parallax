"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef } from "react";

import { Icon } from "@/components/primitives/icon";
import { Image } from "@/components/primitives/image";
import { SmartLink } from "@/components/primitives/smart-link";
import { Badge } from "@/components/ui/badge";
import { listingPath } from "@/lib/paths";
import type { ParallaxChapter } from "@/lib/schema";

gsap.registerPlugin(ScrollTrigger);

type ParallaxStoryEffectProps = {
  chapters: ParallaxChapter[];
};

export function ParallaxStoryEffect({ chapters }: ParallaxStoryEffectProps) {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const ctx = gsap.context(() => {
      const stages = gsap.utils.toArray<HTMLElement>("[data-parallax-stage]");
      stages.forEach((stage) => {
        const bg = stage.querySelector<HTMLElement>("[data-layer='backdrop']");
        const mid = stage.querySelector<HTMLElement>("[data-layer='midground']");
        const fg = stage.querySelector<HTMLElement>("[data-layer='foreground']");
        const detail = stage.querySelector<HTMLElement>("[data-layer='detail']");
        const copy = stage.querySelector<HTMLElement>("[data-layer='copy']");

        const trigger = {
          trigger: stage,
          start: "top bottom",
          end: "bottom top",
          scrub: 0.7,
        };

        if (bg) {
          gsap.fromTo(
            bg,
            { yPercent: -8, scale: 1.08 },
            { yPercent: 8, scale: 1.0, ease: "none", scrollTrigger: trigger },
          );
        }
        if (mid) {
          gsap.fromTo(
            mid,
            { yPercent: 10 },
            { yPercent: -12, ease: "none", scrollTrigger: trigger },
          );
        }
        if (fg) {
          gsap.fromTo(
            fg,
            { yPercent: 18 },
            { yPercent: -18, ease: "none", scrollTrigger: trigger },
          );
        }
        if (detail) {
          gsap.fromTo(
            detail,
            { yPercent: 24 },
            { yPercent: -22, ease: "none", scrollTrigger: trigger },
          );
        }
        if (copy) {
          gsap.fromTo(
            copy,
            { y: 20, opacity: 0.85 },
            { y: -8, opacity: 1, ease: "none", scrollTrigger: trigger },
          );
        }
      });
    }, root);

    return () => ctx.revert();
  }, [chapters]);

  return (
    <div ref={rootRef} className="space-y-12 lg:space-y-16">
      {chapters.map((chapter, idx) => {
        const reversed = idx % 2 === 1;
        return (
          <article
            key={chapter.id}
            data-parallax-stage
            className="grid items-center gap-8 rounded-2xl border border-border bg-card p-5 shadow-md sm:p-8 lg:grid-cols-[1.25fr_1fr] lg:gap-12"
          >
            {/* 4-layer WebP parallax stage */}
            <div
              className={
                reversed
                  ? "relative h-80 overflow-hidden rounded-xl bg-muted sm:h-[26rem] lg:order-2"
                  : "relative h-80 overflow-hidden rounded-xl bg-muted sm:h-[26rem]"
              }
            >
              {/* Layer 1: Far backdrop */}
              <div data-layer="backdrop" className="absolute inset-0 will-change-transform">
                <Image
                  image={chapter.layers.backdrop}
                  sizes="(max-width: 1024px) 100vw, 55vw"
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-black/25" />
              </div>

              {/* Layer 2: Midground framed card */}
              <div
                data-layer="midground"
                className="absolute top-6 right-5 w-[44%] overflow-hidden rounded-lg border-2 border-background/90 shadow-lg will-change-transform sm:right-7 sm:w-[40%]"
              >
                <Image
                  image={chapter.layers.midground}
                  sizes="(max-width: 1024px) 44vw, 22vw"
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>

              {/* Layer 3: Foreground trail card */}
              <div
                data-layer="foreground"
                className="absolute bottom-5 left-5 w-[48%] overflow-hidden rounded-lg border-2 border-background/95 shadow-lg will-change-transform sm:bottom-7 sm:left-7 sm:w-[44%]"
              >
                <Image
                  image={chapter.layers.foreground}
                  sizes="(max-width: 1024px) 48vw, 24vw"
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>

              {/* Layer 4: Floating detail inset */}
              <div
                data-layer="detail"
                className="absolute right-6 bottom-6 hidden w-28 overflow-hidden rounded-lg border-2 border-background shadow-md will-change-transform sm:block"
              >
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

            {/* Editorial story copy */}
            <div data-layer="copy" className={reversed ? "lg:order-1" : undefined}>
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
