import type { Metadata } from "next";

import { HeroSearchSection } from "@/components/sections/hero-search-section";
import { SectionList, sharedSections } from "@/components/sections/registry";
import { getAreas, getListings, getSite } from "@/lib/data";
import { pageMetadata } from "@/lib/seo/metadata";

export async function generateMetadata(): Promise<Metadata> {
  const site = await getSite();
  return pageMetadata(site, { ...site.pages.home.seo, path: "/" });
}

export default async function HomePage() {
  const [site, areas, listings, shared] = await Promise.all([
    getSite(),
    getAreas(),
    getListings(),
    sharedSections(),
  ]);

  const purposes = [...new Set(listings.map((l) => l.purpose))];

  return (
    <SectionList
      order={site.pages.home.sections}
      sections={{
        ...shared,
        hero: (ctx) => (
          <HeroSearchSection
            {...ctx}
            hero={site.pages.home.hero}
            areas={areas}
            purposes={purposes}
            searchCopy={site.ui.search}
            budgetRanges={site.ui.filters.budgetRanges}
          />
        ),
      }}
    />
  );
}
