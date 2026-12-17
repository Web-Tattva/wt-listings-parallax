import { Image } from "@/components/primitives/image";
import { Section } from "@/components/primitives/section";
import type { Site } from "@/lib/schema";

import { SectionHeader } from "./section-header";
import type { SectionBaseProps } from "./types";

type StorySectionProps = SectionBaseProps & {
  story: Site["pages"]["about"]["story"];
};

export function StorySection({ id, tone = "default", story }: StorySectionProps) {
  return (
    <Section id={id} tone={tone} aria-labelledby={`${id}-heading`}>
      <div className="grid items-center gap-8 lg:grid-cols-[1.1fr_1fr] lg:gap-12">
        <div>
          <SectionHeader
            id={`${id}-heading`}
            eyebrow={story.eyebrow}
            title={story.title}
          />
          <div className="mt-4 space-y-4 text-base leading-relaxed text-muted-foreground">
            {story.paragraphs.map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}
          </div>
        </div>

        <div className="overflow-hidden rounded-2xl border border-border bg-muted shadow-md">
          <Image
            image={story.image}
            sizes="(max-width: 1024px) 100vw, 45vw"
            className="aspect-[4/3] w-full object-cover"
          />
        </div>
      </div>
    </Section>
  );
}
