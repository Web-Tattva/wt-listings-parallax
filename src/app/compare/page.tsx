import type { Metadata } from "next";
import { Suspense } from "react";

import { CompareBoard } from "@/components/features/compare-board";
import { Section } from "@/components/primitives/section";
import { PageHeader } from "@/components/sections/page-header";
import { SectionList, sharedSections } from "@/components/sections/registry";
import { getAreas, getListings, getSite } from "@/lib/data";
import { pageMetadata } from "@/lib/seo/metadata";

export async function generateMetadata(): Promise<Metadata> {
  const site = await getSite();
  return pageMetadata(site, { ...site.pages.compare.seo, path: "/compare" });
}

export default async function ComparePage() {
  const [site, listings, areas, shared] = await Promise.all([
    getSite(),
    getListings(),
    getAreas(),
    sharedSections(),
  ]);

  const { header, sections } = site.pages.compare;

  return (
    <>
      <PageHeader
        title={header.title}
        subtitle={header.subtitle}
        breadcrumbs={[
          { name: site.ui.home, path: "/" },
          { name: header.title, path: "/compare" },
        ]}
        breadcrumbLabel={site.ui.breadcrumb}
      />

      <SectionList
        order={sections}
        sections={{
          ...shared,
          compareBoard: (ctx) => (
            <Section {...ctx} size="sm">
              <Suspense fallback={null}>
                <CompareBoard listings={listings} areas={areas} ui={site.ui} />
              </Suspense>
            </Section>
          ),
        }}
      />
    </>
  );
}
