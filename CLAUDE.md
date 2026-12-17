# wt-listings-parallax: Listings & Directory, "Parallax Storytelling"

A Web Tattva **foundation template**, created from [wt-base](https://github.com/Web-Tattva/wt-base). It covers the **Listings & Directory** family in the **Parallax Storytelling** style: full-bleed hero with inline search bar, GSAP ScrollTrigger scrub layered destination scenes (4 WebP layers per chapter via `<HeavyEffect>`), URL-synced directory filters (grid / list / map toggle), side-by-side comparison, day-wise tour itinerary (or INR EMI calculator for property/vehicle), and click-to-load Leaflet + OpenStreetMap.

Signature moment: **Parallax destination scenes leading into packages and itineraries** (`ParallaxStorySection` on Home).

The demo is a fictional Jaipur tour operator (**Aravalli Trails & Expeditions**, INR prices, day-wise itineraries). Client sites and other niches are made by editing only `content/*.json`, `data/*.json`, `public/images/`, and the theme tokens.

Frontend only. Forms are UI-only with mock responses (`src/lib/forms.ts`).

Also read `AGENTS.md`: this project uses Next.js 16, which differs from older Next.js. Check `node_modules/next/dist/docs/` before using an API you are unsure of.

## Niches this template suits

Any directory, inventory, or catalogue business where visitors browse destination/category stories, filter by region/budget, compare options, and inspect full details (19 categories):

- **Travel & Tours:** Travel agencies, tour operators, international tour planners, domestic tour planners, adventure tourism companies, trekking organisers, pilgrimage tour operators, destination management companies, local sightseeing operators. (Set `type: "tour"` and populate `itinerary` in `data/listings.json` to render the day-wise itinerary.)
- **Real Estate & Property:** Real estate agents, property consultants, builders and developers, commercial property dealers. (Set `type: "property"` and `emiEligible: true` to render the INR EMI calculator.)
- **Automotive & Equipment:** Car dealerships, used car dealers, two-wheeler dealerships, agricultural equipment dealers (`type: "vehicle"`, `emiEligible: true`).
- **Other Directories:** Recruitment agencies (`type: "job"`), dog breeders / pet directories.

## Stack

Next.js 16 (App Router, static export) · React 19 · TypeScript strict · Tailwind CSS 4 · GSAP + ScrollTrigger (lazy-loaded via `<HeavyEffect>`) · Leaflet + OpenStreetMap (lazy-loaded on click via `<HeavyEffect>`) · next/font · zod 4 (lazy-loaded on form blur/submit) · react-hook-form · pnpm.

## Rules (do not break these)

1. **No business text inside components.** Every word a visitor can read comes from `content/site.json`, `content/legal.json`, or `data/*.json`.
2. **All data access goes through `src/lib/data.ts`.** Pages and components never import JSON files directly. `data.ts` is server-only.
3. **Every content file has a strict zod schema** in `src/lib/schema.ts` and cross-file validation in `scripts/validate-content.ts`. `pnpm validate` must pass.
4. **Static-export safe.** No cookies/headers/request-time APIs, no server actions, no API routes. Dynamic routes (`/listings/[slug]`, `/legal/[slug]`) use `generateStaticParams` and `dynamicParams = false`.
5. **Heavy effects through `<HeavyEffect>`.** Both `parallaxStory` (GSAP ScrollTrigger scrub) and `leafletMap` (Leaflet + OpenStreetMap) render static poster fallbacks first and stay static when `features.lite`, `prefers-reduced-motion`, or `saveData` is active.
6. **Honest content.** Sample testimonials, stats, and team members carry `"sample": true` and show a visible "Sample" badge.

## Switching the colour preset and font pairing

- **Colour:** `content/site.json` → `theme.colorPreset`:
  - `"saffron"` (default): Warm Sandstone & Saffron Amber — heritage tours, Rajasthan circuits, cultural expeditions, boutique hospitality.
  - `"alpine"`: Deep Pine & Glacier Teal — Himalayan treks, adventure tourism, eco-tours, plotted/hill properties.
  - `"indigo"`: Royal Indigo & Slate — international tour planners, corporate directories, automotive & recruitment.
  Presets live in `COLOR_PRESETS` in `src/theme/tokens.ts` and `COLOR_PRESET_NAMES` in `src/theme/presets.ts`.
- **Fonts:** change the one import in `src/theme/fonts.ts`:
  - `./font-pairings/editorial` (default): Fraunces headings + Plus Jakarta Sans body.
  - `./font-pairings/modern`: Outfit headings + Inter body.

## Sections

Every section is a component in `src/components/sections/` accepting `SectionBaseProps` (`id`, `tone?: "default" | "surface"`). Each page lists its sections in `content/site.json` → `pages.<page>.sections`; `SectionList` (`src/components/sections/registry.tsx`) renders them in order and alternates backgrounds.

### Shared sections (allowed on every page)

| Key | Component | Props (besides `id`, `tone`) | Data source |
| --- | --- | --- | --- |
| `trustBadges` | `TrustBadgesSection` | `copy`, `badges` | `data/trust-badges.json` |
| `parallaxStory` | `ParallaxStorySection` | `copy` (with `chapters` & 4 WebP layers each) | `site.json` → `blocks.parallaxStory` |
| `featuredListings` | `FeaturedListingsSection` | `copy`, `listings`, `ui`, `viewDetailsLabel`, `viewAll?`, `businessName` | `data/listings.json` |
| `areas` | `AreasSection` | `copy`, `areas`, `listingCounts` | `data/areas.json` |
| `process` | `ProcessStepsSection` | `copy`, `steps` | `data/process.json` |
| `stats` | `StatsSection` | `copy`, `stats`, `sampleLabel` | `data/stats.json` |
| `reviews` | `ReviewsSection` | `copy`, `reviews`, `areaNames`, `sampleLabel` | `data/testimonials.json` |
| `agents` | `AgentsSection` | `copy`, `agents`, `areaNames`, `agentsUi`, `sampleLabel` | `data/team.json` |
| `faq` | `FaqSection` | `copy`, `faqs` | `data/faqs.json` |
| `cta` | `CtaSection` | `copy` | `site.json` → `blocks.cta` |

### Page-only sections

| Page | Key | Component | Props (besides `id`, `tone`) |
| --- | --- | --- | --- |
| `home` | `hero` | `HeroSearchSection` | `hero`, `areas`, `purposes`, `searchCopy`, `budgetRanges` |
| `listings` | `listingsExplorer` | `ListingsExplorer` | `listings`, `areas`, `ui`, `businessName`, `center` |
| `compare` | `compareBoard` | `CompareBoard` | `listings`, `areas`, `ui` |
| `agents` | `agentsDirectory` | `AgentsSection` | `copy`, `agents`, `areaNames`, `agentsUi`, `sampleLabel` |
| `about` | `story`, `values` | `StorySection`, `ValuesSection` | `story` / `copy`, `values` |
| `contact` | `contactMain`, `map` | `ContactForm` + details, `ListingMapBlock` | `site`, `listings`, `areas` |

### Family UI blocks (`src/components/features/`)

- `HeroSearchBar`: keyword, region/area, style, and INR budget search + quick region chips.
- `ListingsExplorer`: URL-synced filters (`q`, `area`, `purpose`, `type`, `budget`, `saved`, `sort`, `view=grid|list|map`) with synced map pins and listing cards.
- `ListingCard` + `ListingSaveButton` / `ListingCompareButton`: badges (`featured`, `new`, `sold`, `available`), `localStorage` save & compare, WhatsApp share.
- `ListingGallery`: photo gallery with accessible keyboard/click lightbox.
- `TourItinerary`: day-wise itinerary timeline with location, stay, and meals for `tour` listings.
- `EmiCalculator`: interactive INR EMI calculator for `property` / `vehicle` listings (`emiEligible: true`).
- `ListingMapBlock` + `MapPoster` + `LeafletMap`: static SVG pin locator poster that lazy-loads Leaflet + OpenStreetMap on click via `HeavyEffect`.
- `CompareBoard`: side-by-side comparison table for up to 3 listings.

## JSON files to edit when adapting to a new niche

| File | What to change |
| --- | --- |
| `content/site.json` | `business` (name, category, description), `contact`, `nav`, `footer`, `seo`, `theme.colorPreset`, `features`, `blocks` (incl. `parallaxStory` chapters), `pages` (copy + section order), `ui` (search, filters, listing, emi, compare, map, form labels) |
| `content/legal.json` | Legal templates (`{{business.name}}` etc.); enable/disable in `site.json` → `compliance.legalPages` |
| `data/listings.json` | Listings: `slug`, `title`, `type` (`property`/`vehicle`/`tour`/`job`), `purpose`, `category`, `status`, `price`, `priceLabel`, `areaSlug`, `geo`, `agentSlug`, `images`, `specs`, `highlights`, `emiEligible`, `itinerary`, `inclusions`, `exclusions` |
| `data/areas.json` | Regions / neighbourhoods / branches (`slug`, `name`, `zone`, `geo`, `avgPriceLabel`, `branchAddress`) |
| `data/team.json` | Tour directors / agents / advisors (`slug`, `name`, `role`, `areas`, `specialties`, `licenseId`, `photo`) |
| `data/trust-badges.json` | Trust badges row (`icon`, `title`, `text`) |
| `data/process.json` | Step-by-step booking/journey flow |
| `data/stats.json` | Track record numbers (`sample: true` until real) |
| `data/testimonials.json` | Client reviews (`sample: true` until verified) |
| `data/faqs.json` | Frequently asked questions |
| `public/images/` | Local WebP images (see `images.md` and `docs/CREDITS.md`) |
