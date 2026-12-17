"use client";

import { useSearchParams } from "next/navigation";
import { useMemo } from "react";

import { Icon } from "@/components/primitives/icon";
import { Image } from "@/components/primitives/image";
import { SmartLink } from "@/components/primitives/smart-link";
import { Button } from "@/components/ui/button";
import { MAX_COMPARE, useListingStore } from "@/lib/listings-store";
import { listingPath } from "@/lib/paths";
import type { Area, Listing, UiStrings } from "@/lib/schema";

type CompareBoardProps = {
  listings: Listing[];
  areas: Area[];
  ui: UiStrings;
};

export function CompareBoard({ listings, areas, ui }: CompareBoardProps) {
  const searchParams = useSearchParams();
  const { compare, addCompare, removeCompare, clearCompare } = useListingStore();

  const idsParam = searchParams.get("ids");
  const activeSlugs = useMemo(() => {
    if (idsParam) {
      const fromUrl = idsParam
        .split(",")
        .map((s) => s.trim())
        .filter((s) => listings.some((l) => l.slug === s));
      if (fromUrl.length > 0) return fromUrl.slice(0, MAX_COMPARE);
    }
    return compare.filter((s) => listings.some((l) => l.slug === s)).slice(0, MAX_COMPARE);
  }, [idsParam, compare, listings]);

  const selected = useMemo(
    () =>
      activeSlugs
        .map((slug) => listings.find((l) => l.slug === slug))
        .filter((l): l is Listing => Boolean(l)),
    [activeSlugs, listings],
  );

  const areaNames = useMemo(
    () => Object.fromEntries(areas.map((a) => [a.slug, a.name])),
    [areas],
  );

  const specLabels = useMemo(() => {
    const set = new Set<string>();
    for (const item of selected) {
      for (const spec of item.specs) set.add(spec.label);
    }
    return [...set];
  }, [selected]);

  const remaining = listings.filter((l) => !activeSlugs.includes(l.slug));

  if (selected.length === 0) {
    return (
      <div className="rounded-xl border border-dashed border-border bg-card p-10 text-center">
        <h2 className="font-heading text-xl font-bold text-foreground">{ui.compare.emptyTitle}</h2>
        <p className="mx-auto mt-2 max-w-md text-sm text-muted-foreground">
          {ui.compare.emptyBody}
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Button asChild>
            <SmartLink href="/listings">{ui.compare.browseCta}</SmartLink>
          </Button>
          {listings.slice(0, 2).map((item) => (
            <Button
              key={item.slug}
              type="button"
              variant="outline"
              onClick={() => addCompare(item.slug)}
            >
              + {item.title}
            </Button>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        {selected.length < MAX_COMPARE && remaining.length > 0 ? (
          <select
            value=""
            onChange={(e) => {
              if (e.target.value) addCompare(e.target.value);
            }}
            aria-label={ui.compare.addPlaceholder}
            className="h-10 rounded-lg border border-input bg-background px-3 text-sm"
          >
            <option value="">{ui.compare.addPlaceholder}</option>
            {remaining.map((l) => (
              <option key={l.slug} value={l.slug}>
                {l.title} ({l.priceLabel})
              </option>
            ))}
          </select>
        ) : (
          <p className="text-xs text-muted-foreground">{ui.compare.maxReached}</p>
        )}

        <Button type="button" variant="outline" size="sm" onClick={clearCompare}>
          {ui.compare.clearAll}
        </Button>
      </div>

      <div className="overflow-x-auto rounded-xl border border-border bg-card shadow-sm">
        <table className="w-full min-w-[640px] border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-border bg-surface">
              <th className="w-44 p-4 font-heading text-xs font-semibold tracking-wide text-muted-foreground uppercase">
                {ui.listing.specsTitle}
              </th>
              {selected.map((item) => (
                <th key={item.slug} className="w-64 p-4 align-top">
                  <div className="space-y-2.5">
                    <div className="overflow-hidden rounded-lg bg-muted">
                      <Image
                        image={item.images[0]!}
                        sizes="240px"
                        className="aspect-[16/10] w-full object-cover"
                      />
                    </div>
                    <SmartLink
                      href={listingPath(item.slug)}
                      className="block font-heading text-base font-bold text-foreground hover:text-primary"
                    >
                      {item.title}
                    </SmartLink>
                    <button
                      type="button"
                      onClick={() => removeCompare(item.slug)}
                      className="inline-flex items-center gap-1 text-xs font-medium text-muted-foreground hover:text-destructive"
                    >
                      <Icon name="x" className="h-3.5 w-3.5" />
                      {ui.compare.removeLabel}
                    </button>
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            <tr>
              <th className="p-4 font-medium text-muted-foreground">{ui.compare.priceRow}</th>
              {selected.map((item) => (
                <td key={item.slug} className="p-4 font-heading font-bold text-primary">
                  {item.priceLabel}
                </td>
              ))}
            </tr>
            <tr>
              <th className="p-4 font-medium text-muted-foreground">{ui.compare.areaRow}</th>
              {selected.map((item) => (
                <td key={item.slug} className="p-4">
                  {areaNames[item.areaSlug] ?? item.locality}
                </td>
              ))}
            </tr>
            <tr>
              <th className="p-4 font-medium text-muted-foreground">{ui.compare.purposeRow}</th>
              {selected.map((item) => (
                <td key={item.slug} className="p-4">
                  {item.purpose}
                </td>
              ))}
            </tr>
            <tr>
              <th className="p-4 font-medium text-muted-foreground">{ui.compare.typeRow}</th>
              {selected.map((item) => (
                <td key={item.slug} className="p-4 capitalize">
                  {item.type}
                </td>
              ))}
            </tr>
            <tr>
              <th className="p-4 font-medium text-muted-foreground">{ui.compare.statusRow}</th>
              {selected.map((item) => (
                <td key={item.slug} className="p-4">
                  {ui.listing.badges[item.status]}
                </td>
              ))}
            </tr>
            {specLabels.map((label) => (
              <tr key={label}>
                <th className="p-4 font-medium text-muted-foreground">{label}</th>
                {selected.map((item) => {
                  const spec = item.specs.find((s) => s.label === label);
                  return (
                    <td key={item.slug} className="p-4 font-medium text-foreground">
                      {spec?.value ?? "—"}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
