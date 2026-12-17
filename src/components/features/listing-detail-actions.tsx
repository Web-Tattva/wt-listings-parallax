"use client";

import { Icon } from "@/components/primitives/icon";
import { SmartLink } from "@/components/primitives/smart-link";
import { useListingStore } from "@/lib/listings-store";
import { listingPath } from "@/lib/paths";
import type { UiStrings } from "@/lib/schema";
import { cn } from "@/lib/utils";

type ListingDetailActionsProps = {
  slug: string;
  title: string;
  priceLabel: string;
  businessName: string;
  ui: UiStrings["listing"];
};

export function ListingDetailActions({
  slug,
  title,
  priceLabel,
  businessName,
  ui,
}: ListingDetailActionsProps) {
  const { saved, compare, toggleSaved, toggleCompare } = useListingStore();
  const isSaved = saved.includes(slug);
  const inCompare = compare.includes(slug);

  const shareText = ui.whatsappTemplate
    .replace("{business}", businessName)
    .replace("{title}", title)
    .replace("{price}", priceLabel)
    .replace("{url}", listingPath(slug));

  const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(shareText)}`;

  return (
    <div className="flex flex-wrap items-center gap-2">
      <button
        type="button"
        onClick={() => toggleSaved(slug)}
        aria-pressed={isSaved}
        className={cn(
          "inline-flex min-h-10 items-center gap-1.5 rounded-lg border px-3.5 text-sm font-medium transition-colors",
          isSaved
            ? "border-primary bg-primary text-primary-foreground"
            : "border-border bg-card text-foreground hover:bg-muted",
        )}
      >
        <Icon name="bookmark" className="h-4 w-4" />
        <span>{isSaved ? ui.saved : ui.save}</span>
      </button>

      <button
        type="button"
        onClick={() => toggleCompare(slug)}
        aria-pressed={inCompare}
        className={cn(
          "inline-flex min-h-10 items-center gap-1.5 rounded-lg border px-3.5 text-sm font-medium transition-colors",
          inCompare
            ? "border-primary bg-accent text-accent-foreground"
            : "border-border bg-card text-foreground hover:bg-muted",
        )}
      >
        <Icon name="check" className="h-4 w-4" />
        <span>{inCompare ? ui.compareAdded : ui.compareAdd}</span>
      </button>

      {compare.length > 0 ? (
        <SmartLink
          href={`/compare?ids=${compare.join(",")}`}
          className="inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-primary/30 bg-accent px-3.5 text-sm font-semibold text-accent-foreground hover:bg-accent/80"
        >
          <span>
            {ui.compareNow} ({compare.length})
          </span>
        </SmartLink>
      ) : null}

      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex min-h-10 items-center gap-1.5 rounded-lg bg-whatsapp px-3.5 text-sm font-semibold text-whatsapp-foreground transition-opacity hover:opacity-90"
      >
        <Icon name="share" className="h-4 w-4" />
        <span>{ui.shareWhatsapp}</span>
      </a>
    </div>
  );
}
