import type { Metadata } from "next";

import { ContactForm } from "@/components/features/contact-form";
import { ListingMapBlock } from "@/components/features/listing-map-block";
import { Heading } from "@/components/primitives/heading";
import { Icon } from "@/components/primitives/icon";
import { Section } from "@/components/primitives/section";
import { PageHeader } from "@/components/sections/page-header";
import { SectionList, sharedSections } from "@/components/sections/registry";
import { getAreas, getLegalPages, getListings, getSite } from "@/lib/data";
import { listingPath } from "@/lib/routes";
import { pageMetadata } from "@/lib/seo/metadata";
import { formatAddress, hoursRows, mailtoHref, telHref } from "@/lib/site-utils";

export async function generateMetadata(): Promise<Metadata> {
  const site = await getSite();
  return pageMetadata(site, { ...site.pages.contact.seo, path: "/contact" });
}

export default async function ContactPage() {
  const [site, listings, areas, legalPages, shared] = await Promise.all([
    getSite(),
    getListings(),
    getAreas(),
    getLegalPages(),
    sharedSections(),
  ]);

  const { header, formTitle, formSubtitle, detailsTitle, branchesTitle, sections } =
    site.pages.contact;
  const { ui, contact } = site;
  const privacyPage = legalPages.find((p) => p.key === "privacy");

  return (
    <>
      <PageHeader
        title={header.title}
        subtitle={header.subtitle}
        breadcrumbs={[
          { name: ui.home, path: "/" },
          { name: header.title, path: "/contact" },
        ]}
        breadcrumbLabel={ui.breadcrumb}
      />

      <SectionList
        order={sections}
        sections={{
          ...shared,
          contactMain: (ctx) => (
            <Section {...ctx} size="sm">
              <div className="grid gap-8 lg:grid-cols-[1.2fr_1fr]">
                <div>
                  <Heading level={2} size="md">
                    {formTitle}
                  </Heading>
                  <p className="mt-1.5 mb-5 text-sm text-muted-foreground">{formSubtitle}</p>
                  <ContactForm
                    copy={ui.form}
                    listings={listings.map((l) => ({ slug: l.slug, title: l.title }))}
                    privacyHref={privacyPage ? `/legal/${privacyPage.slug}` : null}
                    endpoint={site.forms.endpoint}
                  />
                </div>

                <div className="space-y-6">
                  <div className="rounded-xl border border-border bg-card p-5 shadow-sm">
                    <h2 className="font-heading text-lg font-bold text-foreground">
                      {detailsTitle}
                    </h2>
                    <dl className="mt-4 space-y-3 text-sm">
                      <div className="flex items-start gap-3">
                        <Icon name="phone" className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                        <div>
                          <dt className="text-xs text-muted-foreground">{ui.contactInfo.phone}</dt>
                          <dd className="font-medium">
                            <a href={telHref(contact.phone)} className="hover:text-primary">
                              {contact.phone}
                            </a>
                          </dd>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <Icon name="mail" className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                        <div>
                          <dt className="text-xs text-muted-foreground">{ui.contactInfo.email}</dt>
                          <dd className="font-medium">
                            <a href={mailtoHref(contact.email)} className="hover:text-primary">
                              {contact.email}
                            </a>
                          </dd>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <Icon name="map-pin" className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                        <div>
                          <dt className="text-xs text-muted-foreground">{ui.contactInfo.address}</dt>
                          <dd className="font-medium">{formatAddress(site)}</dd>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <Icon name="clock" className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                        <div>
                          <dt className="text-xs text-muted-foreground">{ui.contactInfo.hours}</dt>
                          <dd className="font-medium">
                            {hoursRows(site, ui)
                              .filter((r) => !r.closed)
                              .map((r) => `${r.label}: ${r.value}`)
                              .slice(0, 2)
                              .join(" · ")}
                          </dd>
                        </div>
                      </div>
                    </dl>
                  </div>

                  <div className="rounded-xl border border-border bg-card p-5 shadow-sm">
                    <h2 className="font-heading text-lg font-bold text-foreground">
                      {branchesTitle}
                    </h2>
                    <ul className="mt-3 space-y-2.5 text-sm">
                      {areas
                        .filter((a) => a.branchAddress)
                        .map((a) => (
                          <li key={a.slug} className="border-b border-border/60 pb-2 last:border-none last:pb-0">
                            <p className="font-heading font-semibold text-foreground">{a.name}</p>
                            <p className="text-xs text-muted-foreground">{a.branchAddress}</p>
                          </li>
                        ))}
                    </ul>
                  </div>
                </div>
              </div>
            </Section>
          ),
          map: (ctx) => (
            <Section {...ctx} size="sm">
              <Heading level={2} size="md" className="mb-4">
                {site.blocks.map.title}
              </Heading>
              <ListingMapBlock
                pins={listings.slice(0, 6).map((l) => ({
                  slug: l.slug,
                  title: l.title,
                  priceLabel: l.priceLabel,
                  locality: `${l.locality}, ${l.city}`,
                  lat: l.geo.lat,
                  lng: l.geo.lng,
                  href: listingPath(l.slug),
                }))}
                center={contact.geo}
                selectedSlug={null}
                mapLabels={ui.map}
              />
            </Section>
          ),
        }}
      />
    </>
  );
}
