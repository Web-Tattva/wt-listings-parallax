import { Icon } from "@/components/primitives/icon";
import { Image } from "@/components/primitives/image";
import { Section } from "@/components/primitives/section";
import { Badge } from "@/components/ui/badge";
import type { SectionCopy, TeamMember, UiStrings } from "@/lib/schema";
import { telHref } from "@/lib/site-utils";

import { SectionHeader } from "./section-header";
import type { SectionBaseProps } from "./types";

type AgentsSectionProps = SectionBaseProps & {
  copy: SectionCopy;
  agents: TeamMember[];
  areaNames: Record<string, string>;
  agentsUi: UiStrings["agents"];
  sampleLabel: string;
};

export function AgentsSection({
  id,
  tone = "default",
  copy,
  agents,
  areaNames,
  agentsUi,
  sampleLabel,
}: AgentsSectionProps) {
  if (agents.length === 0) return null;

  return (
    <Section id={id} tone={tone} aria-labelledby={`${id}-heading`}>
      <SectionHeader
        id={`${id}-heading`}
        eyebrow={copy.eyebrow}
        title={copy.title}
        subtitle={copy.subtitle}
      />

      <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {agents.map((agent) => (
          <article
            key={agent.slug}
            className="flex flex-col justify-between overflow-hidden rounded-xl border border-border bg-card shadow-sm"
          >
            <div>
              <div className="relative aspect-[16/10] overflow-hidden bg-muted">
                <Image
                  image={agent.photo}
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="h-full w-full object-cover"
                />
                {agent.sample ? (
                  <Badge
                    variant="secondary"
                    className="absolute top-3 right-3 bg-background/92 text-xs text-foreground"
                  >
                    {sampleLabel}
                  </Badge>
                ) : null}
              </div>

              <div className="p-5">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="font-heading text-lg font-bold text-foreground">{agent.name}</h3>
                    <p className="text-xs font-medium text-primary">{agent.role}</p>
                  </div>
                  <span className="rounded-md bg-secondary px-2 py-1 text-xs font-semibold text-secondary-foreground">
                    {agent.experienceYears} {agentsUi.experienceSuffix}
                  </span>
                </div>

                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{agent.bio}</p>

                <dl className="mt-4 space-y-1.5 border-t border-border/70 pt-3 text-xs">
                  <div className="flex gap-2">
                    <dt className="shrink-0 font-medium text-muted-foreground">
                      {agentsUi.areasLabel}:
                    </dt>
                    <dd className="text-foreground">
                      {agent.areas.map((a) => areaNames[a] ?? a).join(", ")}
                    </dd>
                  </div>
                  <div className="flex gap-2">
                    <dt className="shrink-0 font-medium text-muted-foreground">
                      {agentsUi.specialtiesLabel}:
                    </dt>
                    <dd className="text-foreground">{agent.specialties.join(" · ")}</dd>
                  </div>
                  {agent.licenseId ? (
                    <div className="flex gap-2">
                      <dt className="shrink-0 font-medium text-muted-foreground">
                        {agentsUi.licenseLabel}:
                      </dt>
                      <dd className="font-mono text-foreground">{agent.licenseId}</dd>
                    </div>
                  ) : null}
                </dl>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2 border-t border-border bg-surface p-3">
              <a
                href={telHref(agent.phone)}
                className="inline-flex min-h-10 items-center justify-center gap-1.5 rounded-lg border border-border bg-background px-3 text-xs font-semibold text-foreground hover:bg-muted"
              >
                <Icon name="phone" className="h-3.5 w-3.5 text-primary" />
                {agentsUi.callLabel}
              </a>
              <a
                href={`https://wa.me/${agent.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-10 items-center justify-center gap-1.5 rounded-lg bg-whatsapp px-3 text-xs font-semibold text-whatsapp-foreground hover:opacity-90"
              >
                <Icon name="message" className="h-3.5 w-3.5" />
                {agentsUi.whatsappLabel}
              </a>
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}
