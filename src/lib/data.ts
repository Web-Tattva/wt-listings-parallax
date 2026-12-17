/**
 * Server-only data access layer.
 *
 * Pages and sections read content exclusively through these functions.
 * Every JSON file is validated against its zod schema at load time.
 */
import "server-only";

import { cache } from "react";

import legalJson from "../../content/legal.json";
import siteJson from "../../content/site.json";
import areasJson from "../../data/areas.json";
import faqsJson from "../../data/faqs.json";
import listingsJson from "../../data/listings.json";
import processJson from "../../data/process.json";
import statsJson from "../../data/stats.json";
import teamJson from "../../data/team.json";
import testimonialsJson from "../../data/testimonials.json";
import trustBadgesJson from "../../data/trust-badges.json";
import {
  areasSchema,
  faqsSchema,
  legalSchema,
  listingsSchema,
  processStepsSchema,
  siteSchema,
  statsSchema,
  teamSchema,
  testimonialsSchema,
  trustBadgesSchema,
  type Area,
  type LegalPage,
  type Listing,
  type Site,
  type TeamMember,
} from "./schema";

export const getSite = cache(async (): Promise<Site> => siteSchema.parse(siteJson));

export const getLegalPages = cache(async (): Promise<LegalPage[]> => {
  const site = await getSite();
  const parsed = legalSchema.parse(legalJson);
  return parsed.pages.filter((page) => site.compliance.legalPages[page.key]);
});

export const getLegalPageBySlug = cache(async (slug: string): Promise<LegalPage | undefined> => {
  const pages = await getLegalPages();
  return pages.find((p) => p.slug === slug);
});

export const getLegalPage = getLegalPageBySlug;

export const getListings = cache(async (): Promise<Listing[]> => listingsSchema.parse(listingsJson));

export const getFeaturedListings = cache(async (limit = 6): Promise<Listing[]> => {
  const all = await getListings();
  const featured = all.filter((l) => l.featured);
  return (featured.length > 0 ? featured : all).slice(0, limit);
});

export const getListingBySlug = cache(async (slug: string): Promise<Listing | undefined> => {
  const all = await getListings();
  return all.find((l) => l.slug === slug);
});

export const getSimilarListings = cache(async (target: Listing, limit = 3): Promise<Listing[]> => {
  const all = await getListings();
  return all
    .filter((l) => l.slug !== target.slug)
    .sort((a, b) => {
      const score = (x: Listing) =>
        (x.areaSlug === target.areaSlug ? 2 : 0) + (x.purpose === target.purpose ? 1 : 0);
      return score(b) - score(a);
    })
    .slice(0, limit);
});

export const getAreas = cache(async (): Promise<Area[]> => areasSchema.parse(areasJson));

export const getTeam = cache(async (): Promise<TeamMember[]> => teamSchema.parse(teamJson));

export const getAgentBySlug = cache(async (slug: string): Promise<TeamMember | undefined> => {
  const all = await getTeam();
  return all.find((m) => m.slug === slug);
});

export const getTestimonials = cache(async () => testimonialsSchema.parse(testimonialsJson));
export const getFaqs = cache(async () => faqsSchema.parse(faqsJson));
export const getTrustBadges = cache(async () => trustBadgesSchema.parse(trustBadgesJson));
export const getProcessSteps = cache(async () => processStepsSchema.parse(processJson));
export const getStats = cache(async () => statsSchema.parse(statsJson));
