import type { Metadata } from "next";

import { PageHeader } from "@/components/sections/page-header";
import { SectionList, sharedSections } from "@/components/sections/registry";
import { StorySection } from "@/components/sections/story-section";
import { ValuesSection } from "@/components/sections/values-section";
import { getSite } from "@/lib/data";
import { pageMetadata } from "@/lib/seo/metadata";

export async function generateMetadata(): Promise<Metadata> {
  const site = await getSite();
  return pageMetadata(site, { ...site.pages.about.seo, path: "/about" });
}

export default async function AboutPage() {
  const [site, shared] = await Promise.all([getSite(), sharedSections()]);
  const { header, story, values, sections } = site.pages.about;

  return (
    <>
      <PageHeader
        title={header.title}
        subtitle={header.subtitle}
        breadcrumbs={[
          { name: site.ui.home, path: "/" },
          { name: header.title, path: "/about" },
        ]}
        breadcrumbLabel={site.ui.breadcrumb}
      />

      <SectionList
        order={sections}
        sections={{
          ...shared,
          story: (ctx) => <StorySection {...ctx} story={story} />,
          values: (ctx) => <ValuesSection {...ctx} copy={site.blocks.values} values={values} />,
        }}
      />
    </>
  );
}
