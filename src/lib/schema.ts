/**
 * zod schemas for every content file (content/*.json, data/*.json).
 *
 * - Objects are strict: an unknown or misspelled key is an error, not silently ignored.
 * - `pnpm validate` (scripts/validate-content.ts) runs these plus cross-file checks.
 * - src/lib/data.ts parses with these too, so `pnpm build` fails on invalid content.
 */
import { z } from "zod";

import { ICON_NAMES } from "@/components/primitives/icon-names";
import { BUSINESS_CATEGORIES } from "@/lib/seo/categories";
import { COLOR_PRESET_NAMES } from "@/theme/presets";

export {
  contactFormSchema,
  type ContactFormInput,
  type ContactFormValues,
  type FormErrorCode,
  type FormKind,
  type SubmitFormResult,
} from "./form-schemas";

/* -------------------------------------------------------------------------- */
/* Building blocks                                                            */
/* -------------------------------------------------------------------------- */

export const text = z.string().trim().min(1, "Must not be empty");

export const href = text.refine(
  (v) => /^(\/(?!\/)|#|https?:\/\/|mailto:|tel:)/.test(v),
  "Must start with '/', '#', 'https://', 'http://', 'mailto:' or 'tel:'",
);

export const imageSrc = text.refine(
  (v) => /^(\/(?!\/)|https:\/\/)/.test(v),
  "Must be a /public path (starting with '/') or an https:// URL",
);

export const slug = z
  .string()
  .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Use lowercase letters, numbers and single hyphens");

const time24 = z.string().regex(/^([01]\d|2[0-3]):[0-5]\d$/, "Use 24h HH:MM, e.g. 09:30");

export const DAYS = ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"] as const;
export type Day = (typeof DAYS)[number];
export const daySchema = z.enum(DAYS);

export const iconName = z.enum(ICON_NAMES);

export const SOCIAL_PLATFORMS = [
  "facebook",
  "instagram",
  "youtube",
  "whatsapp",
  "x",
  "linkedin",
  "pinterest",
  "google",
  "threads",
  "telegram",
] as const;

export const linkSchema = z.strictObject({
  label: text,
  href,
});

export const imageSchema = z.strictObject({
  src: imageSrc,
  alt: z.string().trim(),
  width: z.number().int().positive(),
  height: z.number().int().positive(),
  blurDataURL: z.string().startsWith("data:image/").optional(),
});

export const sectionCopySchema = z.strictObject({
  eyebrow: text.optional(),
  title: text,
  subtitle: text.optional(),
});

export const pageSeoSchema = z.strictObject({
  title: text,
  description: text.max(300),
});

const pageHeaderSchema = z.strictObject({
  title: text,
  subtitle: text.optional(),
});

const geoSchema = z.strictObject({
  lat: z.number().min(-90).max(90),
  lng: z.number().min(-180).max(180),
});

/* -------------------------------------------------------------------------- */
/* Section keys                                                               */
/* -------------------------------------------------------------------------- */

export const SHARED_SECTION_KEYS = [
  "trustBadges",
  "parallaxStory",
  "featuredListings",
  "areas",
  "process",
  "stats",
  "reviews",
  "agents",
  "faq",
  "cta",
] as const;

export type SharedSectionKey = (typeof SHARED_SECTION_KEYS)[number];

export const PAGE_SECTION_KEYS = {
  home: ["hero", ...SHARED_SECTION_KEYS] as const,
  listings: ["listingsExplorer", ...SHARED_SECTION_KEYS] as const,
  compare: ["compareBoard", ...SHARED_SECTION_KEYS] as const,
  agents: ["agentsDirectory", ...SHARED_SECTION_KEYS] as const,
  about: ["story", "values", ...SHARED_SECTION_KEYS] as const,
  contact: ["contactMain", "map", ...SHARED_SECTION_KEYS] as const,
} as const;

/* -------------------------------------------------------------------------- */
/* Parallax Story                                                             */
/* -------------------------------------------------------------------------- */

export const parallaxChapterSchema = z.strictObject({
  id: slug,
  region: text,
  tag: text,
  title: text,
  summary: text,
  ctaLabel: text,
  listingSlug: slug,
  layers: z.strictObject({
    backdrop: imageSchema,
    midground: imageSchema,
    foreground: imageSchema,
    detail: imageSchema,
  }),
});

export type ParallaxChapter = z.output<typeof parallaxChapterSchema>;

/* -------------------------------------------------------------------------- */
/* content/site.json                                                          */
/* -------------------------------------------------------------------------- */

const addressSchema = z.strictObject({
  street: text,
  locality: z.string().trim(),
  city: text,
  region: text,
  postalCode: text,
  country: text,
  countryCode: z.string().regex(/^[A-Z]{2}$/, "ISO 3166-1 alpha-2, e.g. IN"),
});

const hoursSchema = z.strictObject({
  days: z.array(daySchema).min(1),
  opens: time24,
  closes: time24,
});

const uiSchema = z.strictObject({
  skipToContent: text,
  home: text,
  openMenu: text,
  closeMenu: text,
  close: text,
  breadcrumb: text,
  menuTitle: text,
  toggleTheme: text,
  callNow: text,
  whatsapp: text,
  whatsappAria: text,
  email: text,
  getDirections: text,
  learnMore: text,
  viewAll: text,
  viewDetails: text,
  backToListings: text,
  sampleBadge: text,
  externalLinkSuffix: text,
  contactInfo: z.strictObject({
    phone: text,
    email: text,
    address: text,
    hours: text,
    closed: text,
  }),
  days: z.strictObject({
    Mo: text,
    Tu: text,
    We: text,
    Th: text,
    Fr: text,
    Sa: text,
    Su: text,
  }),
  map: z.strictObject({
    load: text,
    interactiveLabel: text,
    note: text,
    liteNote: text,
    iframeTitle: text,
    pinCountLabel: text,
    resetFilter: text,
    openStreetMapAttribution: text,
  }),
  search: z.strictObject({
    keywordPlaceholder: text,
    areaAll: text,
    purposeAll: text,
    typeAll: text,
    budgetAll: text,
    submitLabel: text,
    quickAreasLabel: text,
  }),
  filters: z.strictObject({
    title: text,
    areaLabel: text,
    purposeLabel: text,
    typeLabel: text,
    budgetLabel: text,
    savedOnlyLabel: text,
    clearAll: text,
    sortLabel: text,
    resultsCount: text,
    noResultsTitle: text,
    noResultsBody: text,
    viewGrid: text,
    viewList: text,
    viewMap: text,
    sortOptions: z.strictObject({
      featured: text,
      priceAsc: text,
      priceDesc: text,
      newest: text,
    }),
    budgetRanges: z.array(
      z.strictObject({
        id: text,
        label: text,
        min: z.number().nonnegative(),
        max: z.number().positive().nullable(),
      }),
    ),
  }),
  listing: z.strictObject({
    badges: z.strictObject({
      available: text,
      featured: text,
      new: text,
      sold: text,
    }),
    save: text,
    saved: text,
    compareAdd: text,
    compareAdded: text,
    compareNow: text,
    shareWhatsapp: text,
    whatsappTemplate: text,
    specsTitle: text,
    highlightsTitle: text,
    overviewTitle: text,
    locationTitle: text,
    itineraryTitle: text,
    inclusionsTitle: text,
    exclusionsTitle: text,
    agentTitle: text,
    enquiryTitle: text,
    enquirySubtitle: text,
    galleryLabel: text,
    openLightbox: text,
    prevImage: text,
    nextImage: text,
  }),
  emi: z.strictObject({
    title: text,
    subtitle: text,
    propertyPriceLabel: text,
    downPaymentLabel: text,
    interestRateLabel: text,
    tenureLabel: text,
    monthlyEmiLabel: text,
    loanAmountLabel: text,
    totalInterestLabel: text,
    totalPayableLabel: text,
    disclaimer: text,
  }),
  compare: z.strictObject({
    emptyTitle: text,
    emptyBody: text,
    browseCta: text,
    addPlaceholder: text,
    removeLabel: text,
    clearAll: text,
    maxReached: text,
    priceRow: text,
    areaRow: text,
    purposeRow: text,
    typeRow: text,
    statusRow: text,
  }),
  agents: z.strictObject({
    experienceSuffix: text,
    areasLabel: text,
    specialtiesLabel: text,
    licenseLabel: text,
    callLabel: text,
    whatsappLabel: text,
  }),
  cookie: z.strictObject({
    message: text,
    accept: text,
    decline: text,
    policyLink: text,
  }),
  legal: z.strictObject({
    lastUpdated: text,
  }),
  footer: z.strictObject({
    followUs: text,
    contact: text,
    legal: text,
    gstin: text,
  }),
  form: z.strictObject({
    nameLabel: text,
    namePlaceholder: text,
    phoneLabel: text,
    phonePlaceholder: text,
    emailLabel: text,
    emailPlaceholder: text,
    listingLabel: text,
    listingNone: text,
    messageLabel: text,
    messagePlaceholder: text,
    consentPrefix: text,
    consentLink: text,
    submit: text,
    submitting: text,
    successTitle: text,
    successBody: text,
    referenceLabel: text,
    sendAnother: text,
    errors: z.strictObject({
      required: text,
      tooShort: text,
      tooLong: text,
      invalidPhone: text,
      invalidEmail: text,
      consent: text,
      submitFailed: text,
    }),
  }),
  notFound: z.strictObject({
    eyebrow: text,
    title: text,
    body: text,
    homeCta: text,
    listingsCta: text,
  }),
});

export const siteSchema = z.strictObject({
  url: z.url({ protocol: /^https$/ }).transform((u) => u.replace(/\/+$/, "")),
  locale: text,
  business: z.strictObject({
    name: text,
    legalName: text,
    tagline: text,
    description: text,
    category: z.enum(BUSINESS_CATEGORIES),
    schemaType: z.union([text, z.array(text).min(1)]).optional(),
    foundedYear: z.number().int().min(1900).max(2100).optional(),
    priceRange: text.optional(),
    logo: imageSchema.optional(),
  }),
  contact: z.strictObject({
    phone: text.regex(/^\+?[\d\s\-()]{7,20}$/, "Digits, spaces, +, -, ( ) only"),
    whatsapp: z.string().regex(/^\d{8,15}$/, "Digits only incl. country code, no +"),
    whatsappMessage: text,
    email: z.email(),
    address: addressSchema,
    geo: geoSchema,
    hours: z.array(hoursSchema),
    hoursNote: text.optional(),
  }),
  social: z.array(
    z.strictObject({
      platform: z.enum(SOCIAL_PLATFORMS),
      url: z.url({ protocol: /^https$/ }),
      label: text,
    }),
  ),
  youtube: z.strictObject({
    channelUrl: z.url({ protocol: /^https$/ }).optional(),
    featuredVideoId: z
      .string()
      .regex(/^[\w-]{11}$/, "11-character YouTube video id")
      .optional(),
    featuredVideoTitle: text.optional(),
  }),
  nav: z.strictObject({
    main: z.array(linkSchema).min(1).max(8),
    cta: linkSchema,
  }),
  footer: z.strictObject({
    about: text,
    columns: z.array(z.strictObject({ title: text, links: z.array(linkSchema).min(1) })).max(3),
    copyright: text,
  }),
  seo: z.strictObject({
    titleTemplate: text.refine((v) => v.includes("%s"), "Must contain %s"),
    defaultTitle: text,
    description: text.max(300),
    keywords: z.array(text),
    twitterHandle: z
      .string()
      .regex(/^@\w{1,15}$/, "e.g. @business")
      .optional(),
    noindex: z.boolean(),
  }),
  compliance: z.strictObject({
    cookieNotice: z.boolean(),
    legalPages: z.strictObject({
      privacy: z.boolean(),
      terms: z.boolean(),
      refund: z.boolean(),
      shipping: z.boolean(),
    }),
    legalLastUpdated: z.iso.date(),
    jurisdiction: text,
    gstin: text.optional(),
    licenseNumber: text.optional(),
    grievanceOfficer: z
      .strictObject({
        name: text,
        email: z.email(),
      })
      .optional(),
  }),
  features: z.strictObject({
    lite: z.boolean(),
    smoothScroll: z.boolean(),
    whatsappButton: z.boolean(),
    mobileCallBar: z.boolean(),
    themeToggle: z.boolean(),
  }),
  theme: z.strictObject({
    defaultMode: z.enum(["light", "dark", "system"]),
    colorPreset: z.enum(COLOR_PRESET_NAMES),
  }),
  demoBadge: z.strictObject({
    enabled: z.boolean(),
    label: text,
    href: z.url({ protocol: /^https$/ }),
  }),
  forms: z.strictObject({
    endpoint: z.union([z.literal(""), z.url({ protocol: /^https$/ })]),
  }),
  blocks: z.strictObject({
    trustBadges: sectionCopySchema,
    parallaxStory: z.strictObject({
      eyebrow: text.optional(),
      title: text,
      subtitle: text.optional(),
      chapters: z.array(parallaxChapterSchema).min(1),
    }),
    featuredListings: sectionCopySchema,
    areas: sectionCopySchema,
    process: sectionCopySchema,
    stats: sectionCopySchema,
    reviews: sectionCopySchema,
    agents: sectionCopySchema,
    faq: sectionCopySchema,
    values: sectionCopySchema,
    similarListings: sectionCopySchema,
    map: sectionCopySchema,
    cta: z.strictObject({
      title: text,
      subtitle: text.optional(),
      primary: linkSchema,
      secondary: linkSchema.optional(),
    }),
  }),
  pages: z.strictObject({
    home: z.strictObject({
      seo: pageSeoSchema,
      hero: z.strictObject({
        eyebrow: text,
        title: text,
        subtitle: text,
        primaryCta: linkSchema,
        secondaryCta: linkSchema.optional(),
        image: imageSchema,
        badges: z.array(text).max(4).optional(),
      }),
      sections: z.array(z.enum(PAGE_SECTION_KEYS.home)).min(1),
    }),
    listings: z.strictObject({
      seo: pageSeoSchema,
      header: pageHeaderSchema,
      sections: z.array(z.enum(PAGE_SECTION_KEYS.listings)).min(1),
    }),
    listingDetail: z.strictObject({
      seo: pageSeoSchema,
    }),
    compare: z.strictObject({
      seo: pageSeoSchema,
      header: pageHeaderSchema,
      sections: z.array(z.enum(PAGE_SECTION_KEYS.compare)).min(1),
    }),
    agents: z.strictObject({
      seo: pageSeoSchema,
      header: pageHeaderSchema,
      sections: z.array(z.enum(PAGE_SECTION_KEYS.agents)).min(1),
    }),
    about: z.strictObject({
      seo: pageSeoSchema,
      header: pageHeaderSchema,
      story: z.strictObject({
        eyebrow: text.optional(),
        title: text,
        paragraphs: z.array(text).min(1),
        image: imageSchema,
      }),
      values: z.array(
        z.strictObject({
          icon: iconName,
          title: text,
          description: text,
        }),
      ),
      sections: z.array(z.enum(PAGE_SECTION_KEYS.about)).min(1),
    }),
    faq: z.strictObject({
      seo: pageSeoSchema,
      header: pageHeaderSchema,
    }),
    contact: z.strictObject({
      seo: pageSeoSchema,
      header: pageHeaderSchema,
      formTitle: text,
      formSubtitle: text,
      detailsTitle: text,
      branchesTitle: text,
      sections: z.array(z.enum(PAGE_SECTION_KEYS.contact)).min(1),
    }),
  }),
  ui: uiSchema,
});

/* -------------------------------------------------------------------------- */
/* content/legal.json                                                         */
/* -------------------------------------------------------------------------- */

export const LEGAL_KEYS = ["privacy", "terms", "refund", "shipping"] as const;
export type LegalKey = (typeof LEGAL_KEYS)[number];

export const legalSchema = z.strictObject({
  pages: z.array(
    z.strictObject({
      key: z.enum(LEGAL_KEYS),
      slug,
      title: text,
      description: text,
      intro: z.array(text).min(1),
      sections: z
        .array(
          z.strictObject({
            heading: text,
            paragraphs: z.array(text).default([]),
            list: z.array(text).default([]),
          }),
        )
        .min(1),
    }),
  ),
});

/* -------------------------------------------------------------------------- */
/* data/*.json                                                                */
/* -------------------------------------------------------------------------- */

export const LISTING_TYPES = ["property", "vehicle", "tour", "job"] as const;
export type ListingType = (typeof LISTING_TYPES)[number];

export const LISTING_STATUSES = ["available", "featured", "new", "sold"] as const;
export type ListingStatus = (typeof LISTING_STATUSES)[number];

export const listingSchema = z.strictObject({
  slug,
  title: text,
  type: z.enum(LISTING_TYPES),
  purpose: text,
  category: text,
  status: z.enum(LISTING_STATUSES),
  featured: z.boolean(),
  price: z.number().nonnegative(),
  priceLabel: text,
  priceUnit: text.optional(),
  areaSlug: slug,
  locality: text,
  city: text,
  geo: geoSchema,
  agentSlug: slug,
  summary: text,
  description: text,
  images: z.array(imageSchema).min(1),
  highlights: z.array(text).min(1),
  specs: z
    .array(
      z.strictObject({
        label: text,
        value: text,
        icon: iconName.optional(),
      }),
    )
    .min(1),
  emiEligible: z.boolean().optional(),
  itinerary: z
    .array(
      z.strictObject({
        day: text,
        title: text,
        location: text.optional(),
        stay: text.optional(),
        meals: text.optional(),
        description: text,
      }),
    )
    .optional(),
  inclusions: z.array(text).optional(),
  exclusions: z.array(text).optional(),
  postedDate: z.iso.date(),
  seo: pageSeoSchema.optional(),
});

export const listingsSchema = z.array(listingSchema).min(1);

export const areaSchema = z.strictObject({
  slug,
  name: text,
  zone: text,
  pincode: text,
  summary: text,
  branchAddress: text.optional(),
  geo: geoSchema,
  avgPriceLabel: text,
  highlights: z.array(text).min(1),
});

export const areasSchema = z.array(areaSchema).min(1);

export const teamMemberSchema = z.strictObject({
  slug,
  name: text,
  role: text,
  bio: text,
  photo: imageSchema,
  phone: text,
  whatsapp: z.string().regex(/^\d{8,15}$/),
  email: z.email(),
  licenseId: text.optional(),
  areas: z.array(slug).min(1),
  specialties: z.array(text).min(1),
  experienceYears: z.number().int().nonnegative(),
  sample: z.boolean().optional(),
});

export const teamSchema = z.array(teamMemberSchema).min(1);

export const testimonialsSchema = z.array(
  z.strictObject({
    name: text,
    role: text.optional(),
    quote: text,
    rating: z.number().int().min(1).max(5),
    areaSlug: slug.optional(),
    date: z.iso.date().optional(),
    sample: z.boolean().optional(),
  }),
);

export const faqsSchema = z.array(
  z.strictObject({
    question: text,
    answer: text,
    category: text.optional(),
  }),
);

export const trustBadgesSchema = z.array(
  z.strictObject({
    icon: iconName,
    title: text,
    text: text,
  }),
);

export const processStepsSchema = z.array(
  z.strictObject({
    step: text,
    icon: iconName,
    title: text,
    description: text,
  }),
);

export const statsSchema = z.array(
  z.strictObject({
    value: text,
    label: text,
    note: text.optional(),
    sample: z.boolean().optional(),
  }),
);

/* -------------------------------------------------------------------------- */
/* Inferred types                                                             */
/* -------------------------------------------------------------------------- */

export type Site = z.output<typeof siteSchema>;
export type Link = z.output<typeof linkSchema>;
export type SectionCopy = z.output<typeof sectionCopySchema>;
export type UiStrings = Site["ui"];
export type LegalPage = z.output<typeof legalSchema>["pages"][number];
export type Listing = z.output<typeof listingSchema>;
export type Area = z.output<typeof areaSchema>;
export type TeamMember = z.output<typeof teamMemberSchema>;
export type Testimonial = z.output<typeof testimonialsSchema>[number];
export type Faq = z.output<typeof faqsSchema>[number];
export type TrustBadge = z.output<typeof trustBadgesSchema>[number];
export type ProcessStep = z.output<typeof processStepsSchema>[number];
export type Stat = z.output<typeof statsSchema>[number];
export type ImageData = z.output<typeof imageSchema>;
