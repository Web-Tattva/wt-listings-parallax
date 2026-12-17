"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useMemo, useState } from "react";

import { Icon } from "@/components/primitives/icon";
import { SmartLink } from "@/components/primitives/smart-link";
import { Button } from "@/components/ui/button";
import { useListingStore } from "@/lib/listings-store";
import { listingPath } from "@/lib/paths";
import type { Area, Listing, UiStrings } from "@/lib/schema";
import { cn } from "@/lib/utils";

import { ListingCard } from "./listing-card";
import { ListingMapBlock } from "./listing-map-block";

type ViewMode = "grid" | "list" | "map";
type SortKey = "featured" | "priceAsc" | "priceDesc" | "newest";

type ListingsExplorerProps = {
  listings: Listing[];
  areas: Area[];
  ui: UiStrings;
  businessName: string;
  center: { lat: number; lng: number };
};

export function ListingsExplorer({
  listings,
  areas,
  ui,
  businessName,
  center,
}: ListingsExplorerProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const { saved, compare } = useListingStore();

  const q = searchParams.get("q") ?? "";
  const area = searchParams.get("area") ?? "";
  const purpose = searchParams.get("purpose") ?? "";
  const type = searchParams.get("type") ?? "";
  const budget = searchParams.get("budget") ?? "";
  const savedOnly = searchParams.get("saved") === "1";
  const sort = (searchParams.get("sort") as SortKey | null) ?? "featured";
  const viewParam = searchParams.get("view") as ViewMode | null;
  const view: ViewMode = viewParam === "list" || viewParam === "map" ? viewParam : "grid";

  const [selectedPin, setSelectedPin] = useState<string | null>(null);
  const [filtersOpen, setFiltersOpen] = useState(false);

  const purposes = useMemo(() => [...new Set(listings.map((l) => l.purpose))], [listings]);
  const types = useMemo(() => [...new Set(listings.map((l) => l.type))], [listings]);

  function updateParam(updates: Record<string, string | null>) {
    const next = new URLSearchParams(searchParams.toString());
    for (const [k, v] of Object.entries(updates)) {
      if (!v) next.delete(k);
      else next.set(k, v);
    }
    const qs = next.toString();
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
  }

  function clearAll() {
    router.replace(pathname, { scroll: false });
    setSelectedPin(null);
  }

  const filtered = useMemo(() => {
    const budgetObj = ui.filters.budgetRanges.find((b) => b.id === budget);
    const needle = q.trim().toLowerCase();

    const list = listings.filter((l) => {
      if (area && l.areaSlug !== area) return false;
      if (purpose && l.purpose !== purpose) return false;
      if (type && l.type !== type) return false;
      if (savedOnly && !saved.includes(l.slug)) return false;
      if (budgetObj) {
        if (l.price < budgetObj.min) return false;
        if (budgetObj.max !== null && l.price > budgetObj.max) return false;
      }
      if (needle) {
        const hay = `${l.title} ${l.locality} ${l.city} ${l.category} ${l.summary}`.toLowerCase();
        if (!hay.includes(needle)) return false;
      }
      return true;
    });

    return [...list].sort((a, b) => {
      if (sort === "priceAsc") return a.price - b.price;
      if (sort === "priceDesc") return b.price - a.price;
      if (sort === "newest") return b.postedDate.localeCompare(a.postedDate);
      return Number(b.featured) - Number(a.featured);
    });
  }, [listings, area, purpose, type, budget, savedOnly, saved, q, sort, ui.filters.budgetRanges]);

  const pins = useMemo(
    () =>
      filtered.map((l) => ({
        slug: l.slug,
        title: l.title,
        priceLabel: l.priceLabel,
        locality: l.locality,
        lat: l.geo.lat,
        lng: l.geo.lng,
        href: listingPath(l.slug),
      })),
    [filtered],
  );

  const hasActiveFilters = Boolean(q || area || purpose || type || budget || savedOnly);

  return (
    <div className="space-y-6">
      {/* Top toolbar */}
      <div className="flex flex-col gap-3 rounded-xl border border-border bg-card p-3 sm:p-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap items-center gap-2">
          <div className="relative flex-1 sm:min-w-64">
            <Icon
              name="search"
              className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-muted-foreground"
            />
            <input
              type="search"
              value={q}
              onChange={(e) => updateParam({ q: e.target.value || null })}
              placeholder={ui.search.keywordPlaceholder}
              aria-label={ui.search.keywordPlaceholder}
              className="h-10 w-full rounded-lg border border-input bg-background pr-3 pl-9 text-sm"
            />
          </div>

          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => setFiltersOpen((o) => !o)}
            className="h-10 gap-1.5 lg:hidden"
          >
            <Icon name="sliders" className="h-4 w-4" />
            {ui.filters.title}
          </Button>

          <button
            type="button"
            onClick={() => updateParam({ saved: savedOnly ? null : "1" })}
            aria-pressed={savedOnly}
            className={cn(
              "inline-flex h-10 items-center gap-1.5 rounded-lg border px-3 text-xs font-medium transition-colors",
              savedOnly
                ? "border-primary bg-primary text-primary-foreground"
                : "border-border bg-background text-foreground hover:bg-muted",
            )}
          >
            <Icon name="bookmark" className="h-3.5 w-3.5" />
            {ui.filters.savedOnlyLabel} ({saved.length})
          </button>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 sm:justify-end">
          <span className="text-xs font-medium text-muted-foreground">
            {ui.filters.resultsCount.replace("{count}", String(filtered.length))}
          </span>

          <select
            value={sort}
            onChange={(e) => updateParam({ sort: e.target.value === "featured" ? null : e.target.value })}
            aria-label={ui.filters.sortLabel}
            className="h-10 rounded-lg border border-input bg-background px-3 text-xs font-medium"
          >
            <option value="featured">{ui.filters.sortOptions.featured}</option>
            <option value="priceAsc">{ui.filters.sortOptions.priceAsc}</option>
            <option value="priceDesc">{ui.filters.sortOptions.priceDesc}</option>
            <option value="newest">{ui.filters.sortOptions.newest}</option>
          </select>

          <div
            role="group"
            aria-label="View mode"
            className="inline-flex overflow-hidden rounded-lg border border-border bg-background"
          >
            {(
              [
                ["grid", "grid", ui.filters.viewGrid],
                ["list", "list", ui.filters.viewList],
                ["map", "map", ui.filters.viewMap],
              ] as const
            ).map(([mode, icon, label]) => (
              <button
                key={mode}
                type="button"
                onClick={() => updateParam({ view: mode === "grid" ? null : mode })}
                aria-pressed={view === mode}
                aria-label={label}
                className={cn(
                  "inline-flex h-10 items-center gap-1.5 px-3 text-xs font-medium transition-colors",
                  view === mode
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:text-foreground",
                )}
              >
                <Icon name={icon} className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">{label}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Main layout: Filter sidebar + results */}
      <div className="grid gap-6 lg:grid-cols-[260px_1fr]">
        <aside
          className={cn(
            "space-y-4 rounded-xl border border-border bg-card p-4 lg:block lg:self-start",
            filtersOpen ? "block" : "hidden",
          )}
        >
          <div className="flex items-center justify-between">
            <h2 className="font-heading text-sm font-bold text-foreground">{ui.filters.title}</h2>
            {hasActiveFilters ? (
              <button
                type="button"
                onClick={clearAll}
                className="text-xs font-semibold text-primary hover:underline"
              >
                {ui.filters.clearAll}
              </button>
            ) : null}
          </div>

          <div className="space-y-3">
            <div>
              <label htmlFor="filter-area" className="text-xs font-medium text-muted-foreground">
                {ui.filters.areaLabel}
              </label>
              <select
                id="filter-area"
                value={area}
                onChange={(e) => updateParam({ area: e.target.value || null })}
                className="mt-1 h-10 w-full rounded-lg border border-input bg-background px-3 text-sm"
              >
                <option value="">{ui.search.areaAll}</option>
                {areas.map((a) => (
                  <option key={a.slug} value={a.slug}>
                    {a.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="filter-purpose" className="text-xs font-medium text-muted-foreground">
                {ui.filters.purposeLabel}
              </label>
              <select
                id="filter-purpose"
                value={purpose}
                onChange={(e) => updateParam({ purpose: e.target.value || null })}
                className="mt-1 h-10 w-full rounded-lg border border-input bg-background px-3 text-sm"
              >
                <option value="">{ui.search.purposeAll}</option>
                {purposes.map((p) => (
                  <option key={p} value={p}>
                    {p}
                  </option>
                ))}
              </select>
            </div>

            {types.length > 1 ? (
              <div>
                <label htmlFor="filter-type" className="text-xs font-medium text-muted-foreground">
                  {ui.filters.typeLabel}
                </label>
                <select
                  id="filter-type"
                  value={type}
                  onChange={(e) => updateParam({ type: e.target.value || null })}
                  className="mt-1 h-10 w-full rounded-lg border border-input bg-background px-3 text-sm capitalize"
                >
                  <option value="">{ui.search.typeAll}</option>
                  {types.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
              </div>
            ) : null}

            <div>
              <label htmlFor="filter-budget" className="text-xs font-medium text-muted-foreground">
                {ui.filters.budgetLabel}
              </label>
              <select
                id="filter-budget"
                value={budget}
                onChange={(e) => updateParam({ budget: e.target.value || null })}
                className="mt-1 h-10 w-full rounded-lg border border-input bg-background px-3 text-sm"
              >
                <option value="">{ui.search.budgetAll}</option>
                {ui.filters.budgetRanges.map((b) => (
                  <option key={b.id} value={b.id}>
                    {b.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {compare.length > 0 ? (
            <div className="rounded-lg border border-primary/25 bg-accent p-3">
              <p className="text-xs font-semibold text-accent-foreground">
                {ui.listing.compareNow} ({compare.length}/3)
              </p>
              <SmartLink
                href={`/compare?ids=${compare.join(",")}`}
                className="mt-2 inline-flex min-h-9 w-full items-center justify-center gap-1.5 rounded-md bg-primary px-3 text-xs font-semibold text-primary-foreground hover:opacity-90"
              >
                <span>{ui.listing.compareNow}</span>
                <Icon name="arrow-right" className="h-3.5 w-3.5" />
              </SmartLink>
            </div>
          ) : null}
        </aside>

        <div>
          {filtered.length === 0 ? (
            <div className="rounded-xl border border-dashed border-border bg-card p-10 text-center">
              <h3 className="font-heading text-lg font-bold text-foreground">
                {ui.filters.noResultsTitle}
              </h3>
              <p className="mt-2 text-sm text-muted-foreground">{ui.filters.noResultsBody}</p>
              {hasActiveFilters ? (
                <Button type="button" onClick={clearAll} className="mt-5">
                  {ui.filters.clearAll}
                </Button>
              ) : null}
            </div>
          ) : view === "map" ? (
            <div className="grid gap-5 xl:grid-cols-[1.15fr_1fr]">
              <ListingMapBlock
                pins={pins}
                center={center}
                selectedSlug={selectedPin}
                onSelectPin={setSelectedPin}
                mapLabels={ui.map}
                heightClass="h-[26rem] xl:sticky xl:top-24 xl:h-[36rem]"
              />
              <div className="space-y-4">
                {filtered.map((item) => (
                  <ListingCard
                    key={item.slug}
                    listing={item}
                    ui={ui.listing}
                    viewDetailsLabel={ui.viewDetails}
                    businessName={businessName}
                    layout="list"
                    highlighted={selectedPin === item.slug}
                    onHighlight={setSelectedPin}
                  />
                ))}
              </div>
            </div>
          ) : (
            <div
              className={cn(
                view === "list"
                  ? "space-y-4"
                  : "grid gap-5 sm:grid-cols-2 xl:grid-cols-2",
              )}
            >
              {filtered.map((item) => (
                <ListingCard
                  key={item.slug}
                  listing={item}
                  ui={ui.listing}
                  viewDetailsLabel={ui.viewDetails}
                  businessName={businessName}
                  layout={view === "list" ? "list" : "grid"}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
