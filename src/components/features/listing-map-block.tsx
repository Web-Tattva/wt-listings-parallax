"use client";

import { useState } from "react";

import { HeavyEffect } from "@/components/motion/heavy-effect";
import { useMotionSettings } from "@/components/motion/motion-provider";
import type { UiStrings } from "@/lib/schema";

import type { MapPinItem } from "./leaflet-map-types";
import { MapPoster } from "./map-poster";

type ListingMapBlockProps = {
  pins: MapPinItem[];
  center: { lat: number; lng: number };
  selectedSlug: string | null;
  onSelectPin?: (slug: string) => void;
  mapLabels: UiStrings["map"];
  heightClass?: string;
};

export function ListingMapBlock({
  pins,
  center,
  selectedSlug,
  onSelectPin,
  mapLabels,
  heightClass = "h-80 sm:h-96",
}: ListingMapBlockProps) {
  const { lite } = useMotionSettings();
  const [interactive, setInteractive] = useState(false);

  if (!interactive || lite) {
    return (
      <MapPoster
        pins={pins}
        selectedSlug={selectedSlug}
        onSelectPin={onSelectPin}
        onActivateInteractive={() => setInteractive(true)}
        loadLabel={mapLabels.load}
        pinCountLabel={mapLabels.pinCountLabel}
        note={lite ? mapLabels.liteNote : mapLabels.note}
        interactiveEnabled={!lite}
        heightClass={heightClass}
      />
    );
  }

  return (
    <HeavyEffect
      effect="leafletMap"
      replacePoster
      props={{
        pins,
        center,
        selectedSlug,
        onSelectPin,
        attribution: mapLabels.openStreetMapAttribution,
        heightClass,
      }}
      poster={
        <MapPoster
          pins={pins}
          selectedSlug={selectedSlug}
          onSelectPin={onSelectPin}
          loadLabel={mapLabels.load}
          pinCountLabel={mapLabels.pinCountLabel}
          note={mapLabels.note}
          interactiveEnabled={false}
          heightClass={heightClass}
        />
      }
    />
  );
}
