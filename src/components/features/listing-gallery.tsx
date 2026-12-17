"use client";

import { useEffect, useState } from "react";

import { Icon } from "@/components/primitives/icon";
import { Image } from "@/components/primitives/image";
import type { ImageData, UiStrings } from "@/lib/schema";
import { cn } from "@/lib/utils";

type ListingGalleryProps = {
  images: ImageData[];
  labels: UiStrings["listing"];
  closeLabel: string;
};

export function ListingGallery({ images, labels, closeLabel }: ListingGalleryProps) {
  const [active, setActive] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const safeIndex = Math.min(active, Math.max(0, images.length - 1));
  const current = images[safeIndex]!;

  useEffect(() => {
    if (!lightboxOpen) return;
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setLightboxOpen(false);
      if (e.key === "ArrowRight") setActive((i) => (i + 1) % images.length);
      if (e.key === "ArrowLeft") setActive((i) => (i - 1 + images.length) % images.length);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightboxOpen, images.length]);

  return (
    <div aria-label={labels.galleryLabel}>
      <div className="relative overflow-hidden rounded-xl border border-border bg-muted">
        <button
          type="button"
          onClick={() => setLightboxOpen(true)}
          aria-label={labels.openLightbox}
          className="group relative block aspect-[16/10] w-full overflow-hidden text-left"
        >
          <Image
            image={current}
            priority
            sizes="(max-width: 1024px) 100vw, 60vw"
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
          />
          <span className="absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-lg bg-background/92 px-3 py-1.5 text-xs font-semibold text-foreground shadow-sm">
            <Icon name="maximize" className="h-3.5 w-3.5" />
            {labels.openLightbox} ({safeIndex + 1}/{images.length})
          </span>
        </button>
      </div>

      {images.length > 1 ? (
        <div className="mt-3 grid grid-cols-4 gap-2 sm:grid-cols-5">
          {images.map((img, i) => (
            <button
              key={`${img.src}-${i}`}
              type="button"
              onClick={() => setActive(i)}
              aria-current={i === safeIndex ? "true" : undefined}
              className={cn(
                "overflow-hidden rounded-lg border-2 transition-all",
                i === safeIndex
                  ? "border-primary ring-2 ring-primary/25"
                  : "border-transparent opacity-75 hover:opacity-100",
              )}
            >
              <Image
                image={img}
                sizes="160px"
                className="aspect-[16/10] w-full object-cover"
              />
            </button>
          ))}
        </div>
      ) : null}

      {lightboxOpen ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={labels.galleryLabel}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4"
        >
          <button
            type="button"
            onClick={() => setLightboxOpen(false)}
            aria-label={closeLabel}
            className="absolute top-4 right-4 inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/15 text-white hover:bg-white/25"
          >
            <Icon name="x" className="h-5 w-5" />
          </button>

          {images.length > 1 ? (
            <>
              <button
                type="button"
                onClick={() => setActive((i) => (i - 1 + images.length) % images.length)}
                aria-label={labels.prevImage}
                className="absolute left-3 inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/15 text-white hover:bg-white/25 sm:left-6"
              >
                <Icon name="chevron-left" className="h-6 w-6" />
              </button>
              <button
                type="button"
                onClick={() => setActive((i) => (i + 1) % images.length)}
                aria-label={labels.nextImage}
                className="absolute right-3 inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/15 text-white hover:bg-white/25 sm:right-6"
              >
                <Icon name="chevron-right" className="h-6 w-6" />
              </button>
            </>
          ) : null}

          <div className="max-h-[85vh] max-w-5xl overflow-hidden rounded-xl">
            <Image
              image={current}
              sizes="100vw"
              className="max-h-[78vh] w-auto object-contain"
            />
            {current.alt ? (
              <p className="mt-2 text-center text-sm text-white/85">{current.alt}</p>
            ) : null}
          </div>
        </div>
      ) : null}
    </div>
  );
}
