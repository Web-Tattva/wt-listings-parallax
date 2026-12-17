import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { ContactForm } from "@/components/features/contact-form";
import { EmiCalculator } from "@/components/features/emi-calculator";
import { JsonLd } from "@/components/features/json-ld";
import { ListingCard } from "@/components/features/listing-card";
import { ListingDetailActions } from "@/components/features/listing-detail-actions";
import { ListingGallery } from "@/components/features/listing-gallery";
import { ListingMapBlock } from "@/components/features/listing-map-block";
import { TourItinerary } from "@/components/features/tour-itinerary";
import { Heading } from "@/components/primitives/heading";
import { Icon } from "@/components/primitives/icon";
import { Image } from "@/components/primitives/image";
import { Section } from "@/components/primitives/section";
import { SmartLink } from "@/components/primitives/smart-link";
import { Badge } from "@/components/ui/badge";
import {
  getAgentBySlug,
  getLegalPages,
  getListingBySlug,
  getListings,
  getSimilarListings,
  getSite,
} from "@/lib/data";
import { listingPath, slugParams } from "@/lib/routes";
import { breadcrumbJsonLd, listingJsonLd } from "@/lib/seo/json-ld";
import { pageMetadata } from "@/lib/seo/metadata";
import { telHref } from "@/lib/site-utils";

export const dynamicParams = false;

export async function generateStaticParams() {
  const listings = await getListings();
  return slugParams(listings.map((l) => l.slug));
}

export async function generateMetadata({
  params,
}: PageProps<"/listings/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const [site, listing] = await Promise.all([getSite(), getListingBySlug(slug)]);
  if (!listing) return {};
  return pageMetadata(site, {
    title: listing.seo?.title ?? `${listing.title} — ${listing.priceLabel}`,
    description: listing.seo?.description ?? listing.summary,
    path: listingPath(listing.slug),
  });
}

export default async function ListingDetailPage({ params }: PageProps<"/listings/[slug]">) {
  const { slug } = await params;
  const [site, listing, allListings, legalPages] = await Promise.all([
    getSite(),
    getListingBySlug(slug),
    getListings(),
    getLegalPages(),
  ]);
  if (!listing) notFound();

  const [agent, similar] = await Promise.all([
    getAgentBySlug(listing.agentSlug),
    getSimilarListings(listing, 3),
  ]);

  const { ui } = site;
  const privacyPage = legalPages.find((p) => p.key === "privacy");

  return (
    <>
      <Section size="sm" className="border-b border-border bg-surface pt-6 pb-8">
        <nav aria-label={ui.breadcrumb} className="mb-4 text-xs text-muted-foreground">
          <ol className="flex flex-wrap items-center gap-1.5">
            <li>
              <SmartLink href="/" className="hover:text-foreground">
                {ui.home}
              </SmartLink>
            </li>
            <li aria-hidden="true">/</li>
            <li>
              <SmartLink href="/listings" className="hover:text-foreground">
                {site.pages.listings.header.title}
              </SmartLink>
            </li>
            <li aria-hidden="true">/</li>
            <li className="font-medium text-foreground">{listing.title}</li>
          </ol>
        </nav>

        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <Badge>{ui.listing.badges[listing.status]}</Badge>
              <Badge variant="secondary">{listing.purpose}</Badge>
              <Badge variant="outline">{listing.category}</Badge>
            </div>
            <Heading level={1} size="xl" className="mt-2.5">
              {listing.title}
            </Heading>
            <p className="mt-1.5 flex items-center gap-1.5 text-sm text-muted-foreground">
              <Icon name="map-pin" className="h-4 w-4 text-primary" />
              <span>
                {listing.locality}, {listing.city}
              </span>
            </p>
          </div>

          <div className="flex flex-col items-start gap-3 lg:items-end">
            <div className="flex items-baseline gap-2">
              <p className="font-heading text-3xl font-bold text-primary">{listing.priceLabel}</p>
              {listing.priceUnit ? (
                <span className="text-xs text-muted-foreground">{listing.priceUnit}</span>
              ) : null}
            </div>
            <ListingDetailActions
              slug={listing.slug}
              title={listing.title}
              priceLabel={listing.priceLabel}
              businessName={site.business.name}
              ui={ui.listing}
            />
          </div>
        </div>
      </Section>

      <Section size="sm">
        <div className="grid gap-8 lg:grid-cols-[1.45fr_1fr]">
          <div className="space-y-8">
            <ListingGallery
              images={listing.images}
              labels={ui.listing}
              closeLabel={ui.close}
            />

            {/* Overview */}
            <div>
              <Heading level={2} size="md">
                {ui.listing.overviewTitle}
              </Heading>
              <p className="mt-3 text-base leading-relaxed text-muted-foreground">
                {listing.description}
              </p>
            </div>

            {/* Key Specifications Table */}
            <div>
              <Heading level={2} size="md">
                {ui.listing.specsTitle}
              </Heading>
              <dl className="mt-4 grid gap-3 sm:grid-cols-2">
                {listing.specs.map((spec) => (
                  <div
                    key={spec.label}
                    className="flex items-center justify-between gap-3 rounded-xl border border-border bg-card px-4 py-3"
                  >
                    <dt className="flex items-center gap-2 text-sm text-muted-foreground">
                      {spec.icon ? <Icon name={spec.icon} className="h-4 w-4 text-primary" /> : null}
                      {spec.label}
                    </dt>
                    <dd className="font-heading text-sm font-semibold text-foreground">{spec.value}</dd>
                  </div>
                ))}
              </dl>
            </div>

            {/* Highlights */}
            <div>
              <Heading level={2} size="md">
                {ui.listing.highlightsTitle}
              </Heading>
              <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
                {listing.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 rounded-lg border border-border/70 bg-surface px-3.5 py-2.5 text-sm"
                  >
                    <Icon name="circle-check" className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Day-wise Itinerary (for tours) or EMI Calculator (for property/vehicle) */}
            {listing.type === "tour" && listing.itinerary && listing.itinerary.length > 0 ? (
              <TourItinerary title={ui.listing.itineraryTitle} itinerary={listing.itinerary} />
            ) : null}

            {(listing.type === "property" || listing.type === "vehicle") && listing.emiEligible ? (
              <EmiCalculator initialPrice={listing.price} copy={ui.emi} />
            ) : null}

            {/* Inclusions & Exclusions */}
            {listing.inclusions || listing.exclusions ? (
              <div className="grid gap-5 sm:grid-cols-2">
                {listing.inclusions && listing.inclusions.length > 0 ? (
                  <div className="rounded-xl border border-border bg-card p-5">
                    <h3 className="font-heading text-base font-bold text-foreground">
                      {ui.listing.inclusionsTitle}
                    </h3>
                    <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
                      {listing.inclusions.map((inc) => (
                        <li key={inc} className="flex items-start gap-2">
                          <Icon name="check" className="mt-0.5 h-4 w-4 shrink-0 text-success" />
                          <span>{inc}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ) : null}
                {listing.exclusions && listing.exclusions.length > 0 ? (
                  <div className="rounded-xl border border-border bg-card p-5">
                    <h3 className="font-heading text-base font-bold text-foreground">
                      {ui.listing.exclusionsTitle}
                    </h3>
                    <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
                      {listing.exclusions.map((exc) => (
                        <li key={exc} className="flex items-start gap-2">
                          <Icon name="x" className="mt-0.5 h-4 w-4 shrink-0 text-destructive" />
                          <span>{exc}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ) : null}
              </div>
            ) : null}

            {/* Location Map */}
            <div>
              <Heading level={2} size="md" className="mb-4">
                {ui.listing.locationTitle}
              </Heading>
              <ListingMapBlock
                pins={[
                  {
                    slug: listing.slug,
                    title: listing.title,
                    priceLabel: listing.priceLabel,
                    locality: `${listing.locality}, ${listing.city}`,
                    lat: listing.geo.lat,
                    lng: listing.geo.lng,
                    href: listingPath(listing.slug),
                  },
                ]}
                center={listing.geo}
                selectedSlug={listing.slug}
                mapLabels={ui.map}
                heightClass="h-72 sm:h-80"
              />
            </div>
          </div>

          {/* Right rail: Advisor card + Enquiry form */}
          <aside className="space-y-6 lg:sticky lg:top-24 lg:self-start">
            {agent ? (
              <div className="rounded-xl border border-border bg-card p-5 shadow-sm">
                <p className="text-xs font-semibold tracking-wider text-highlight uppercase">
                  {ui.listing.agentTitle}
                </p>
                <div className="mt-3 flex items-center gap-3.5">
                  <div className="h-14 w-14 shrink-0 overflow-hidden rounded-full bg-muted">
                    <Image
                      image={agent.photo}
                      sizes="56px"
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div>
                    <h3 className="font-heading text-base font-bold text-foreground">{agent.name}</h3>
                    <p className="text-xs text-muted-foreground">{agent.role}</p>
                    {agent.licenseId ? (
                      <p className="mt-0.5 font-mono text-[11px] text-primary">{agent.licenseId}</p>
                    ) : null}
                  </div>
                </div>

                <div className="mt-4 grid grid-cols-2 gap-2">
                  <a
                    href={telHref(agent.phone)}
                    className="inline-flex min-h-10 items-center justify-center gap-1.5 rounded-lg border border-border bg-background px-3 text-xs font-semibold text-foreground hover:bg-muted"
                  >
                    <Icon name="phone" className="h-3.5 w-3.5 text-primary" />
                    {ui.agents.callLabel}
                  </a>
                  <a
                    href={`https://wa.me/${agent.whatsapp}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-10 items-center justify-center gap-1.5 rounded-lg bg-whatsapp px-3 text-xs font-semibold text-whatsapp-foreground hover:opacity-90"
                  >
                    <Icon name="message" className="h-3.5 w-3.5" />
                    {ui.agents.whatsappLabel}
                  </a>
                </div>
              </div>
            ) : null}

            <div>
              <h2 className="font-heading text-lg font-bold text-foreground">
                {ui.listing.enquiryTitle}
              </h2>
              <p className="mt-1 mb-3 text-sm text-muted-foreground">
                {ui.listing.enquirySubtitle}
              </p>
              <ContactForm
                copy={ui.form}
                listings={allListings.map((l) => ({ slug: l.slug, title: l.title }))}
                defaultListing={listing.slug}
                privacyHref={privacyPage ? `/legal/${privacyPage.slug}` : null}
                endpoint={site.forms.endpoint}
              />
            </div>
          </aside>
        </div>
      </Section>

      {/* Similar listings */}
      {similar.length > 0 ? (
        <Section tone="surface" size="sm">
          <Heading level={2} size="lg">
            {site.blocks.similarListings.title}
          </Heading>
          {site.blocks.similarListings.subtitle ? (
            <p className="mt-1.5 text-sm text-muted-foreground">
              {site.blocks.similarListings.subtitle}
            </p>
          ) : null}
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {similar.map((item) => (
              <ListingCard
                key={item.slug}
                listing={item}
                ui={ui.listing}
                viewDetailsLabel={ui.viewDetails}
                businessName={site.business.name}
              />
            ))}
          </div>
        </Section>
      ) : null}

      <JsonLd
        data={[
          listingJsonLd(site, listing),
          breadcrumbJsonLd(site, [
            { name: ui.home, path: "/" },
            { name: site.pages.listings.header.title, path: "/listings" },
            { name: listing.title, path: listingPath(listing.slug) },
          ]),
        ]}
      />
    </>
  );
}
