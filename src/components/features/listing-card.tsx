import { Icon } from "@/components/primitives/icon";
import { Image } from "@/components/primitives/image";
import { SmartLink } from "@/components/primitives/smart-link";
import { Badge } from "@/components/ui/badge";
import { listingPath } from "@/lib/paths";
import type { Listing, UiStrings } from "@/lib/schema";
import { cn } from "@/lib/utils";

import { ListingCompareButton, ListingSaveButton } from "./listing-card-actions";

type ListingCardProps = {
  listing: Listing;
  ui: UiStrings["listing"];
  viewDetailsLabel: string;
  businessName: string;
  layout?: "grid" | "list";
  highlighted?: boolean;
  onHighlight?: (slug: string) => void;
};

const STATUS_STYLE: Record<Listing["status"], string> = {
  featured: "bg-primary text-primary-foreground",
  new: "bg-emerald-700 text-white",
  available: "bg-secondary text-secondary-foreground",
  sold: "bg-muted-foreground text-background",
};

export function ListingCard({
  listing,
  ui,
  viewDetailsLabel,
  businessName,
  layout = "grid",
  highlighted = false,
  onHighlight,
}: ListingCardProps) {
  const cover = listing.images[0]!;
  const href = listingPath(listing.slug);

  const shareText = ui.whatsappTemplate
    .replace("{business}", businessName)
    .replace("{title}", listing.title)
    .replace("{price}", listing.priceLabel)
    .replace("{url}", href);

  const whatsappShareUrl = `https://wa.me/?text=${encodeURIComponent(shareText)}`;

  return (
    <article
      onMouseEnter={onHighlight ? () => onHighlight(listing.slug) : undefined}
      className={cn(
        "group flex overflow-hidden rounded-xl border bg-card text-card-foreground shadow-sm transition-all hover:shadow-md",
        layout === "list" ? "flex-col sm:flex-row" : "flex-col",
        highlighted ? "border-primary ring-2 ring-primary/25" : "border-border",
      )}
    >
      <div
        className={cn(
          "relative shrink-0 overflow-hidden bg-muted",
          layout === "list" ? "aspect-[16/10] sm:w-64 sm:aspect-auto" : "aspect-[16/10] w-full",
        )}
      >
        <SmartLink href={href} className="block h-full w-full">
          <Image
            image={cover}
            sizes={layout === "list" ? "(max-width: 640px) 100vw, 256px" : "(max-width: 768px) 100vw, 33vw"}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
          />
        </SmartLink>

        <div className="pointer-events-none absolute top-3 left-3 flex flex-wrap gap-1.5">
          <Badge className={cn("text-xs font-semibold", STATUS_STYLE[listing.status])}>
            {ui.badges[listing.status]}
          </Badge>
          <Badge variant="secondary" className="bg-background/92 text-xs font-medium text-foreground">
            {listing.purpose}
          </Badge>
        </div>

        <ListingSaveButton slug={listing.slug} saveLabel={ui.save} savedLabel={ui.saved} />
      </div>

      <div className="flex flex-1 flex-col justify-between p-4 sm:p-5">
        <div>
          <div className="flex items-baseline justify-between gap-2">
            <p className="font-heading text-lg font-bold text-primary sm:text-xl">
              {listing.priceLabel}
            </p>
            {listing.priceUnit ? (
              <span className="text-xs text-muted-foreground">{listing.priceUnit}</span>
            ) : null}
          </div>

          <h3 className="mt-1 font-heading text-base font-semibold leading-snug text-foreground">
            <SmartLink href={href} className="hover:text-primary">
              {listing.title}
            </SmartLink>
          </h3>

          <p className="mt-1 flex items-center gap-1 text-xs text-muted-foreground">
            <Icon name="map-pin" className="h-3.5 w-3.5 shrink-0 text-primary" />
            <span>
              {listing.locality}, {listing.city}
            </span>
          </p>

          <p className="mt-2.5 line-clamp-2 text-sm text-muted-foreground">{listing.summary}</p>

          <dl className="mt-3 flex flex-wrap gap-x-4 gap-y-1.5 border-t border-border/70 pt-3 text-xs">
            {listing.specs.slice(0, 3).map((spec) => (
              <div key={spec.label} className="flex items-center gap-1 text-foreground">
                {spec.icon ? <Icon name={spec.icon} className="h-3.5 w-3.5 text-muted-foreground" /> : null}
                <dt className="sr-only">{spec.label}</dt>
                <dd className="font-medium">{spec.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-border/70 pt-3">
          <div className="flex items-center gap-1.5">
            <ListingCompareButton slug={listing.slug} ui={ui} />
            <a
              href={whatsappShareUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={ui.shareWhatsapp}
              title={ui.shareWhatsapp}
              className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-border bg-background text-muted-foreground transition-colors hover:text-foreground"
            >
              <Icon name="share" className="h-4 w-4" />
            </a>
          </div>

          <SmartLink
            href={href}
            className="inline-flex min-h-10 items-center gap-1 px-2 text-xs font-semibold text-primary hover:underline"
          >
            {viewDetailsLabel}
            <Icon name="arrow-right" className="h-3.5 w-3.5" />
          </SmartLink>
        </div>
      </div>
    </article>
  );
}
