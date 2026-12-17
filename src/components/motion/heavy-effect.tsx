"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState, type ReactNode } from "react";

import type { MapPinItem } from "@/components/features/leaflet-map-types";
import type { ParallaxChapter } from "@/lib/schema";

import { useMotionSettings } from "./motion-provider";

const EFFECTS = {
  parallaxStory: dynamic(
    () => import("./effects/parallax-story-effect").then((m) => m.ParallaxStoryEffect),
    { ssr: false },
  ),
  leafletMap: dynamic(
    () => import("@/components/features/leaflet-map").then((m) => m.LeafletMap),
    { ssr: false },
  ),
};

export type EffectProps = {
  parallaxStory: {
    chapters: ParallaxChapter[];
  };
  leafletMap: {
    pins: MapPinItem[];
    center: { lat: number; lng: number };
    selectedSlug: string | null;
    onSelectPin?: (slug: string) => void;
    attribution: string;
    heightClass?: string;
  };
};

type HeavyEffectProps<K extends keyof typeof EFFECTS> = {
  effect: K;
  props: EffectProps[K];
  poster: ReactNode;
  className?: string;
  replacePoster?: boolean;
  deferMs?: number;
};

export function HeavyEffect<K extends keyof typeof EFFECTS>({
  effect,
  props,
  poster,
  className,
  replacePoster = false,
  deferMs = 0,
}: HeavyEffectProps<K>) {
  const { lite } = useMotionSettings();
  const ref = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    if (lite) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    if (connection?.saveData) return;

    const el = ref.current;
    if (!el) return;

    let timer: ReturnType<typeof setTimeout> | undefined;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          observer.disconnect();
          if (deferMs > 0) {
            timer = setTimeout(() => setEnabled(true), deferMs);
          } else {
            setEnabled(true);
          }
        }
      },
      { rootMargin: "0px" },
    );
    observer.observe(el);
    return () => {
      observer.disconnect();
      if (timer) clearTimeout(timer);
    };
  }, [lite, deferMs]);

  const Effect = EFFECTS[effect] as React.ComponentType<EffectProps[K]>;
  return (
    <div ref={ref} className={className} style={{ position: "relative" }}>
      {replacePoster && enabled ? null : poster}
      {enabled ? <Effect {...props} /> : null}
    </div>
  );
}
