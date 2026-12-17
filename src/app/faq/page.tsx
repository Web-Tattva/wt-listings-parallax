import type { Metadata } from "next";

import { JsonLd } from "@/components/features/json-ld";
import { FaqSection } from "@/components/sections/faq-section";
import { PageHeader } from "@/components/sections/page-header";
import { getFaqs, getSite } from "@/lib/data";
import { faqJsonLd } from "@/lib/seo/json-ld";
import { pageMetadata } from "@/lib/seo/metadata";

export async function generateMetadata(): Promise<Metadata> {
  const site = await getSite();
  return pageMetadata(site, { ...site.pages.faq.seo, path: "/faq" });
}

export default async function FaqPage() {
  const [site, faqs] = await Promise.all([getSite(), getFaqs()]);
  const { header } = site.pages.faq;

  return (
    <>
      <PageHeader
        title={header.title}
        subtitle={header.subtitle}
        breadcrumbs={[
          { name: site.ui.home, path: "/" },
          { name: header.title, path: "/faq" },
        ]}
        breadcrumbLabel={site.ui.breadcrumb}
      />

      <FaqSection id="section-faq" copy={site.blocks.faq} faqs={faqs} />
      <JsonLd data={faqJsonLd(faqs)} />
    </>
  );
}
