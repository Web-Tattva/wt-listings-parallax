/**
 * pnpm validate
 *
 * Validates content/*.json and data/*.json against the zod schemas in src/lib/schema.ts,
 * then runs cross-file checks. Exits with code 1 on any error. Runs before every build.
 */
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";

import { z } from "zod";

import { listingPath, STATIC_ROUTES } from "../src/lib/routes";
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
  type ImageData,
} from "../src/lib/schema";
import { fillTemplate } from "../src/lib/template";

const root = process.cwd();
const errors: string[] = [];
const warnings: string[] = [];

function load<T extends z.ZodType>(file: string, schema: T): z.output<T> | undefined {
  const path = join(root, file);
  if (!existsSync(path)) {
    errors.push(`${file}: file is missing`);
    return undefined;
  }
  let json: unknown;
  try {
    json = JSON.parse(readFileSync(path, "utf8"));
  } catch (error) {
    errors.push(`${file}: invalid JSON: ${(error as Error).message}`);
    return undefined;
  }
  const result = schema.safeParse(json);
  if (!result.success) {
    errors.push(`${file}:\n${z.prettifyError(result.error)}`);
    return undefined;
  }
  return result.data;
}

const site = load("content/site.json", siteSchema);
const legal = load("content/legal.json", legalSchema);
const listings = load("data/listings.json", listingsSchema);
const areas = load("data/areas.json", areasSchema);
const team = load("data/team.json", teamSchema);
const testimonials = load("data/testimonials.json", testimonialsSchema);
const faqs = load("data/faqs.json", faqsSchema);
const trustBadges = load("data/trust-badges.json", trustBadgesSchema);
const processSteps = load("data/process.json", processStepsSchema);
const stats = load("data/stats.json", statsSchema);

function duplicates(values: string[]): string[] {
  return [...new Set(values.filter((v, i) => values.indexOf(v) !== i))];
}

function checkImage(file: string, image: ImageData | undefined) {
  if (!image || !image.src.startsWith("/")) return;
  if (!existsSync(join(root, "public", image.src))) {
    errors.push(`${file}: image not found in /public: ${image.src}`);
  }
}

if (
  site &&
  legal &&
  listings &&
  areas &&
  team &&
  testimonials &&
  faqs &&
  trustBadges &&
  processSteps &&
  stats
) {
  const live = !site.demoBadge.enabled;

  for (const s of duplicates(listings.map((l) => l.slug))) {
    errors.push(`data/listings.json: duplicate slug "${s}"`);
  }
  for (const s of duplicates(areas.map((a) => a.slug))) {
    errors.push(`data/areas.json: duplicate slug "${s}"`);
  }
  for (const s of duplicates(team.map((m) => m.slug))) {
    errors.push(`data/team.json: duplicate slug "${s}"`);
  }
  for (const s of duplicates(legal.pages.map((p) => p.slug))) {
    errors.push(`content/legal.json: duplicate slug "${s}"`);
  }
  for (const q of duplicates(faqs.map((f) => f.question))) {
    errors.push(`data/faqs.json: duplicate question "${q}"`);
  }

  const areaSlugs = new Set(areas.map((a) => a.slug));
  const agentSlugs = new Set(team.map((m) => m.slug));
  const listingSlugs = new Set(listings.map((l) => l.slug));

  for (const l of listings) {
    if (!areaSlugs.has(l.areaSlug)) {
      errors.push(`data/listings.json (${l.slug}): unknown areaSlug "${l.areaSlug}"`);
    }
    if (!agentSlugs.has(l.agentSlug)) {
      errors.push(`data/listings.json (${l.slug}): unknown agentSlug "${l.agentSlug}"`);
    }
  }

  for (const ch of site.blocks.parallaxStory.chapters) {
    if (!listingSlugs.has(ch.listingSlug)) {
      errors.push(`content/site.json (parallaxStory.${ch.id}): unknown listingSlug "${ch.listingSlug}"`);
    }
    checkImage("content/site.json", ch.layers.backdrop);
    checkImage("content/site.json", ch.layers.midground);
    checkImage("content/site.json", ch.layers.foreground);
    checkImage("content/site.json", ch.layers.detail);
  }

  // Internal links must point at real pages
  const enabledLegal = legal.pages.filter((p) => site.compliance.legalPages[p.key]);
  const knownRoutes = new Set<string>([
    ...STATIC_ROUTES,
    ...listings.map((l) => listingPath(l.slug)),
    ...enabledLegal.map((p) => `/legal/${p.slug}`),
  ]);
  const normalize = (href: string) => {
    const path = href.split(/[?#]/)[0] ?? "/";
    return path === "/" ? "/" : path.replace(/\/+$/, "");
  };
  const checkLink = (where: string, href: string) => {
    if (!href.startsWith("/")) return;
    if (!knownRoutes.has(normalize(href))) {
      errors.push(`${where}: internal link "${href}" does not match any page`);
    }
  };
  for (const l of site.nav.main) checkLink("site.nav.main", l.href);
  checkLink("site.nav.cta", site.nav.cta.href);
  for (const col of site.footer.columns) {
    for (const l of col.links) checkLink(`site.footer.${col.title}`, l.href);
  }
  checkLink("site.pages.home.hero.primaryCta", site.pages.home.hero.primaryCta.href);
  if (site.pages.home.hero.secondaryCta) {
    checkLink("site.pages.home.hero.secondaryCta", site.pages.home.hero.secondaryCta.href);
  }
  checkLink("site.blocks.cta.primary", site.blocks.cta.primary.href);
  if (site.blocks.cta.secondary) checkLink("site.blocks.cta.secondary", site.blocks.cta.secondary.href);

  // Images exist
  checkImage("content/site.json", site.business.logo);
  checkImage("content/site.json", site.pages.home.hero.image);
  checkImage("content/site.json", site.pages.about.story.image);
  for (const l of listings) {
    for (const img of l.images) checkImage(`data/listings.json (${l.slug})`, img);
  }
  for (const m of team) checkImage(`data/team.json (${m.slug})`, m.photo);

  // Legal template placeholders
  const vars: Record<string, string> = {
    "business.name": site.business.name,
    "business.legalName": site.business.legalName,
    "contact.email": site.contact.email,
    "contact.phone": site.contact.phone,
    "contact.address": site.contact.address.city,
    "compliance.jurisdiction": site.compliance.jurisdiction,
    "compliance.grievanceOfficer.name": site.compliance.grievanceOfficer?.name ?? site.business.name,
    "compliance.grievanceOfficer.email": site.compliance.grievanceOfficer?.email ?? site.contact.email,
    "grievance.name": site.compliance.grievanceOfficer?.name ?? site.business.name,
    "grievance.email": site.compliance.grievanceOfficer?.email ?? site.contact.email,
    address: site.contact.address.city,
    url: site.url,
  };
  for (const page of legal.pages) {
    try {
      for (const para of page.intro) fillTemplate(para, vars, `content/legal.json (${page.key})`);
      for (const sec of page.sections) {
        for (const para of sec.paragraphs) fillTemplate(para, vars, `content/legal.json (${page.key})`);
      }
    } catch (err) {
      errors.push((err as Error).message);
    }
  }

  // Live-site placeholder checks
  if (live) {
    if (site.url.includes("example.com")) errors.push("site.url still points at example.com");
    if (site.contact.email.includes("example.com")) errors.push("site.contact.email still uses example.com");
    if (site.seo.noindex) errors.push("site.seo.noindex is true on a live site");
    for (const t of testimonials) {
      if (t.sample) errors.push(`data/testimonials.json: "${t.name}" is still marked sample: true`);
    }
    for (const s of stats) {
      if (s.sample) errors.push(`data/stats.json: "${s.label}" is still marked sample: true`);
    }
    for (const m of team) {
      if (m.sample) errors.push(`data/team.json: "${m.name}" is still marked sample: true`);
    }
  }
}

for (const w of warnings) console.warn(`warn: ${w}`);
if (errors.length > 0) {
  console.error("Content validation failed:\n");
  for (const e of errors) console.error(`- ${e}`);
  process.exit(1);
}
console.log("Content validation passed.");
