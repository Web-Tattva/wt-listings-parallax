"use client";

import { Icon } from "@/components/primitives/icon";
import { SmartLink } from "@/components/primitives/smart-link";
import { cn } from "@/lib/utils";

import type { MapPinItem } from "./leaflet-map-types";

type MapPosterProps = {
  pins: MapPinItem[];
  selectedSlug: string | null;
  onSelectPin?: (slug: string) => void;
  onActivateInteractive?: () => void;
  loadLabel: string;
  pinCountLabel: string;
  note: string;
  interactiveEnabled: boolean;
  heightClass?: string;
};

function projectPins(pins: MapPinItem[]) {
  if (pins.length === 0) return [];
  const lats = pins.map((p) => p.lat);
  const lngs = pins.map((p) => p.lng);
  const minLat = Math.min(...lats);
  const maxLat = Math.max(...lats);
  const minLng = Math.min(...lngs);
  const maxLng = Math.max(...lngs);
  const latSpan = Math.max(0.5, maxLat - minLat);
  const lngSpan = Math.max(0.5, maxLng - minLng);

  return pins.map((p) => {
    const x = 14 + ((p.lng - minLng) / lngSpan) * 72;
    const y = 82 - ((p.lat - minLat) / latSpan) * 64;
    return { ...p, x, y };
  });
}

export function MapPoster({
  pins,
  selectedSlug,
  onSelectPin,
  onActivateInteractive,
  loadLabel,
  pinCountLabel,
  note,
  interactiveEnabled,
  heightClass = "h-80 sm:h-96",
}: MapPosterProps) {
  const projected = projectPins(pins);
  const active = pins.find((p) => p.slug === selectedSlug) ?? pins[0];

  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-xl border border-border bg-surface",
        heightClass,
      )}
    >
      {/* Subtle coordinate grid */}
      <svg
        aria-hidden="true"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 h-full w-full text-border/70"
      >
        <path
          d="M0 25 H100 M0 50 H100 M0 75 H100 M25 0 V100 M50 0 V100 M75 0 V100"
          stroke="currentColor"
          strokeWidth="0.3"
          fill="none"
        />
      </svg>

      {/* Top status pill */}
      <div className="absolute top-3 left-3 z-10 flex flex-wrap items-center gap-2">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-background/95 px-3 py-1 text-xs font-semibold text-foreground shadow-sm">
          <Icon name="map-pin" className="h-3.5 w-3.5 text-primary" />
          {pinCountLabel.replace("{count}", String(pins.length))}
        </span>
      </div>

      {/* Interactive map trigger */}
      {interactiveEnabled && onActivateInteractive ? (
        <div className="absolute top-3 right-3 z-10">
          <button
            type="button"
            onClick={onActivateInteractive}
            className="inline-flex min-h-9 items-center gap-1.5 rounded-lg bg-primary px-3.5 py-1.5 text-xs font-semibold text-primary-foreground shadow-sm transition-opacity hover:opacity-90"
          >
            <Icon name="map" className="h-3.5 w-3.5" />
            {loadLabel}
          </button>
        </div>
      ) : null}

      {/* Projected pins */}
      {projected.map((pin) => {
        const isSelected = pin.slug === active?.slug;
        return (
          <button
            key={pin.slug}
            type="button"
            onClick={() => onSelectPin?.(pin.slug)}
            style={{ left: `${pin.x}%`, top: `${pin.y}%` }}
            aria-label={`${pin.title} — ${pin.priceLabel}`}
            className={cn(
              "absolute -translate-x-1/2 -translate-y-1/2 rounded-full border px-2.5 py-1 text-xs font-semibold shadow-sm transition-transform",
              isSelected
                ? "z-20 scale-105 border-primary bg-primary text-primary-foreground"
                : "z-10 border-border bg-background/95 text-foreground hover:border-primary",
            )}
          >
            {pin.priceLabel}
          </button>
        );
      })}

      {/* Selected pin card */}
      {active ? (
        <div className="absolute right-3 bottom-3 left-3 z-20 flex flex-col justify-between gap-2 rounded-lg border border-border bg-background/96 p-3 shadow-md sm:flex-row sm:items-center">
          <div className="min-w-0">
            <p className="truncate font-heading text-sm font-semibold text-foreground">
              {active.title}
            </p>
            <p className="truncate text-xs text-muted-foreground">
              {active.locality} · <span className="font-semibold text-primary">{active.priceLabel}</span>
            </p>
          </div>
          <div className="flex items-center justify-between gap-3">
            <span className="hidden text-[11px] text-muted-foreground md:inline">{note}</span>
            <SmartLink
              href={active.href}
              className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-primary hover:underline"
            >
              <span>View</span>
              <Icon name="arrow-right" className="h-3.5 w-3.5" />
            </SmartLink>
          </div>
        </div>
      ) : null}
    </div>
  );
}
