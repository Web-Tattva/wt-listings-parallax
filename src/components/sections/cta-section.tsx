import { Icon } from "@/components/primitives/icon";
import { Section } from "@/components/primitives/section";
import { SmartLink } from "@/components/primitives/smart-link";
import { Button } from "@/components/ui/button";
import type { Site } from "@/lib/schema";

import type { SectionBaseProps } from "./types";

type CtaSectionProps = SectionBaseProps & {
  copy: Site["blocks"]["cta"];
};

export function CtaSection({ id, tone = "default", copy }: CtaSectionProps) {
  return (
    <Section id={id} tone={tone} size="sm" aria-labelledby={`${id}-heading`}>
      <div className="flex flex-col justify-between gap-6 rounded-2xl bg-primary px-6 py-8 text-primary-foreground shadow-md sm:px-10 sm:py-10 lg:flex-row lg:items-center">
        <div className="max-w-2xl">
          <h2 id={`${id}-heading`} className="font-heading text-2xl font-bold sm:text-3xl">
            {copy.title}
          </h2>
          {copy.subtitle ? (
            <p className="mt-2 text-sm text-primary-foreground/90 sm:text-base">{copy.subtitle}</p>
          ) : null}
        </div>

        <div className="flex flex-wrap gap-3">
          <Button asChild size="lg" variant="secondary" className="h-11 px-6">
            <SmartLink href={copy.primary.href}>
              <span>{copy.primary.label}</span>
              <Icon name="arrow-right" className="h-4 w-4" />
            </SmartLink>
          </Button>
          {copy.secondary ? (
            <Button
              asChild
              size="lg"
              variant="outline"
              className="h-11 border-primary-foreground/35 bg-transparent px-6 text-primary-foreground hover:bg-primary-foreground/15 hover:text-primary-foreground"
            >
              <SmartLink href={copy.secondary.href}>{copy.secondary.label}</SmartLink>
            </Button>
          ) : null}
        </div>
      </div>
    </Section>
  );
}
