"use client";

import { Icon } from "@/components/primitives/icon";
import { useListingStore } from "@/lib/listings-store";
import type { UiStrings } from "@/lib/schema";
import { cn } from "@/lib/utils";

export function ListingSaveButton({
  slug,
  saveLabel,
  savedLabel,
}: {
  slug: string;
  saveLabel: string;
  savedLabel: string;
}) {
  const { saved, toggleSaved } = useListingStore();
  const isSaved = saved.includes(slug);

  return (
    <button
      type="button"
      onClick={() => toggleSaved(slug)}
      aria-pressed={isSaved}
      aria-label={isSaved ? savedLabel : saveLabel}
      title={isSaved ? savedLabel : saveLabel}
      className={cn(
        "absolute top-3 right-3 inline-flex h-10 w-10 items-center justify-center rounded-full border shadow-sm transition-colors",
        isSaved
          ? "border-primary bg-primary text-primary-foreground"
          : "border-border/80 bg-background/95 text-foreground hover:bg-background",
      )}
    >
      <Icon name="bookmark" className="h-4 w-4" />
    </button>
  );
}

export function ListingCompareButton({
  slug,
  ui,
}: {
  slug: string;
  ui: UiStrings["listing"];
}) {
  const { compare, toggleCompare } = useListingStore();
  const inCompare = compare.includes(slug);

  return (
    <button
      type="button"
      onClick={() => toggleCompare(slug)}
      aria-pressed={inCompare}
      className={cn(
        "inline-flex min-h-10 items-center gap-1.5 rounded-md border px-3 text-xs font-medium transition-colors",
        inCompare
          ? "border-primary bg-accent text-accent-foreground"
          : "border-border bg-background text-muted-foreground hover:text-foreground",
      )}
    >
      <Icon name="check" className={cn("h-3.5 w-3.5", inCompare ? "opacity-100" : "opacity-40")} />
      <span>{inCompare ? ui.compareAdded : ui.compareAdd}</span>
    </button>
  );
}
