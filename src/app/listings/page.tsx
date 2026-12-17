import type { Metadata } from "next";
import { Suspense } from "react";

import { ListingsExplorer } from "@/components/features/listings-explorer";
import { Section } from "@/components/primitives/section";
import { PageHeader } from "@/components/sections/page-header";
import { SectionList, sharedSections } from "@/components/sections/registry";
import { getAreas, getListings, getSite } from "@/lib/data";
import { pageMetadata } from "@/lib/seo/metadata";

export async function generateMetadata(): Promise<Metadata> {
  const site = await getSite();
  return pageMetadata(site, { ...site.pages.listings.seo, path: "/listings" });
}

export default async function ListingsPage() {
  const [site, listings, areas, shared] = await Promise.all([
    getSite(),
    getListings(),
    getAreas(),
    sharedSections(),
  ]);

  const { header, sections } = site.pages.listings;

  return (
    <>
      <PageHeader
        title={header.title}
        subtitle={header.subtitle}
        breadcrumbs={[
          { name: site.ui.home, path: "/" },
          { name: header.title, path: "/listings" },
        ]}
        breadcrumbLabel={site.ui.breadcrumb}
      />

      <SectionList
        order={sections}
        sections={{
          ...shared,
          listingsExplorer: (ctx) => (
            <Section {...ctx} size="sm">
              <Suspense fallback={null}>
                <ListingsExplorer
                  listings={listings}
                  areas={areas}
                  ui={site.ui}
                  businessName={site.business.name}
                  center={site.contact.geo}
                />
              </Suspense>
            </Section>
          ),
        }}
      />
    </>
  );
}
