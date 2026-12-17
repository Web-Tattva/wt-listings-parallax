# wt-listings-parallax

Web Tattva foundation template for the **Listings & Directory** family in the **Parallax Storytelling** style.

Demo niche: **Aravalli Trails & Expeditions** — a fictional Jaipur-based tour operator offering curated Indian heritage circuits, trans-Himalayan overlands, and Kerala backwater retreats with INR pricing and day-wise itineraries.

## Screenshots

### Desktop (1440×900)
![Desktop view](docs/screenshots/desktop.png)

### Mobile (360×800)
![Mobile view](docs/screenshots/mobile.png)

### Key Interaction (Day-Wise Itinerary & Actions)
![Listing detail day-wise itinerary](docs/screenshots/interaction.png)

## Features

- **Parallax Destination Stories (`ParallaxStorySection`)**: 3 multi-chapter destination stories, each with 4 WebP layers scrubbed at distinct depths via GSAP ScrollTrigger inside `<HeavyEffect>`, with a static poster fallback when `features.lite`, `prefers-reduced-motion`, or `saveData` is active.
- **Hero Search (`HeroSearchSection`)**: Above-the-fold keyword, region, style, and INR budget search + quick region chips.
- **Listings Directory (`ListingsExplorer`)**: URL-synced filters (`q`, `area`, `purpose`, `type`, `budget`, `saved`, `sort`, `view`), Grid / List / Map view toggle, saved favourites, side-by-side compare strip, and WhatsApp sharing.
- **Listing Detail (`/listings/[slug]`)**: Photo gallery lightbox, spec table, highlights, **day-wise itinerary** (`TourItinerary` for tours) or **INR EMI calculator** (`EmiCalculator` for property/vehicle), inclusions/exclusions, click-to-load OpenStreetMap (`ListingMapBlock`), assigned regional director, and enquiry form (lazy-loaded zod validation).
- **Side-by-Side Comparison (`/compare`)**: Compare up to 3 listings across INR price, region, travel style, and specs.
- **3 Colour Presets & 2 Font Pairings**: `saffron` (default), `alpine`, `indigo` in `src/theme/tokens.ts`; `editorial` (Fraunces + Plus Jakarta Sans) and `modern` (Outfit + Inter) in `src/theme/fonts.ts`.

## Commands

```bash
pnpm install
pnpm dev          # local dev server
pnpm validate     # validate content/*.json and data/*.json
pnpm lint         # eslint
pnpm typecheck    # next typegen + tsc --noEmit
pnpm build        # validate + static export to out/
pnpm preview      # serve out/ locally
```

See [CLAUDE.md](CLAUDE.md) for architecture rules, section props, and adapting to any of the 19 supported Listings & Directory categories.
