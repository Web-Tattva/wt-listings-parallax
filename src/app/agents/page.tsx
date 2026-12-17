import type { Metadata } from "next";

import { AgentsSection } from "@/components/sections/agents-section";
import { PageHeader } from "@/components/sections/page-header";
import { SectionList, sharedSections } from "@/components/sections/registry";
import { getAreas, getSite, getTeam } from "@/lib/data";
import { pageMetadata } from "@/lib/seo/metadata";

export async function generateMetadata(): Promise<Metadata> {
  const site = await getSite();
  return pageMetadata(site, { ...site.pages.agents.seo, path: "/agents" });
}

export default async function AgentsPage() {
  const [site, agents, areas, shared] = await Promise.all([
    getSite(),
    getTeam(),
    getAreas(),
    sharedSections(),
  ]);

  const areaNames = Object.fromEntries(areas.map((a) => [a.slug, a.name]));
  const { header, sections } = site.pages.agents;

  return (
    <>
      <PageHeader
        title={header.title}
        subtitle={header.subtitle}
        breadcrumbs={[
          { name: site.ui.home, path: "/" },
          { name: header.title, path: "/agents" },
        ]}
        breadcrumbLabel={site.ui.breadcrumb}
      />

      <SectionList
        order={sections}
        sections={{
          ...shared,
          agentsDirectory: (ctx) => (
            <AgentsSection
              {...ctx}
              copy={site.blocks.agents}
              agents={agents}
              areaNames={areaNames}
              agentsUi={site.ui.agents}
              sampleLabel={site.ui.sampleBadge}
            />
          ),
        }}
      />
    </>
  );
}
