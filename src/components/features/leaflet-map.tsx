"use client";

import L from "leaflet";
import { useEffect, useRef } from "react";

import { cn } from "@/lib/utils";

import type { MapPinItem } from "./leaflet-map-types";

type LeafletMapProps = {
  pins: MapPinItem[];
  center: { lat: number; lng: number };
  selectedSlug: string | null;
  onSelectPin?: (slug: string) => void;
  attribution: string;
  heightClass?: string;
};

export function LeafletMap({
  pins,
  center,
  selectedSlug,
  onSelectPin,
  attribution,
  heightClass = "h-80 sm:h-96",
}: LeafletMapProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<L.Map | null>(null);
  const markersRef = useRef<Map<string, L.CircleMarker>>(new Map());

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    // Load Leaflet CSS once on demand when map mounts
    if (!document.getElementById("wt-leaflet-css")) {
      const link = document.createElement("link");
      link.id = "wt-leaflet-css";
      link.rel = "stylesheet";
      link.href = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.css";
      document.head.appendChild(link);
    }

    const map = L.map(el, { scrollWheelZoom: false }).setView([center.lat, center.lng], 6);
    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution,
      maxZoom: 18,
    }).addTo(map);

    mapRef.current = map;
    const markerMap = markersRef.current;

    return () => {
      markerMap.clear();
      map.remove();
      mapRef.current = null;
    };
  }, [center.lat, center.lng, attribution]);

  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;

    markersRef.current.forEach((m) => m.remove());
    markersRef.current.clear();

    const bounds: [number, number][] = [];
    for (const pin of pins) {
      const isSelected = pin.slug === selectedSlug;
      const marker = L.circleMarker([pin.lat, pin.lng], {
        radius: isSelected ? 10 : 7,
        color: "#ffffff",
        weight: 2,
        fillColor: isSelected ? "#b45309" : "#1d4ed8",
        fillOpacity: 0.95,
      }).addTo(map);

      marker.bindPopup(
        `<div style="min-width:160px"><strong>${pin.title}</strong><br/><span>${pin.locality}</span><br/><strong style="color:#b45309">${pin.priceLabel}</strong><br/><a href="${pin.href}">View details</a></div>`,
      );
      marker.on("click", () => onSelectPin?.(pin.slug));
      markersRef.current.set(pin.slug, marker);
      bounds.push([pin.lat, pin.lng]);
    }

    if (bounds.length > 1) {
      map.fitBounds(bounds, { padding: [36, 36], maxZoom: 12 });
    } else if (bounds.length === 1) {
      map.setView(bounds[0]!, 10);
    }
  }, [pins, selectedSlug, onSelectPin]);

  return (
    <div
      ref={containerRef}
      className={cn("w-full overflow-hidden rounded-xl border border-border", heightClass)}
    />
  );
}
