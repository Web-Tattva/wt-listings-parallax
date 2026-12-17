"use client";

import { useCallback, useSyncExternalStore } from "react";

const SAVED_KEY = "wt_saved_listings";
const COMPARE_KEY = "wt_compare_listings";
const STORE_EVENT = "wt-listings-store-change";
export const MAX_COMPARE = 3;

const EMPTY: string[] = [];
const cache: Record<string, { raw: string | null; parsed: string[] }> = {};

function getSnapshot(key: string): string[] {
  if (typeof window === "undefined") return EMPTY;
  try {
    const raw = window.localStorage.getItem(key);
    const entry = cache[key];
    if (entry && entry.raw === raw) return entry.parsed;
    const parsed = raw ? JSON.parse(raw) : [];
    const list = Array.isArray(parsed) ? parsed.filter((x): x is string => typeof x === "string") : EMPTY;
    cache[key] = { raw, parsed: list };
    return list;
  } catch {
    return EMPTY;
  }
}

function subscribe(callback: () => void) {
  window.addEventListener(STORE_EVENT, callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener(STORE_EVENT, callback);
    window.removeEventListener("storage", callback);
  };
}

function writeList(key: string, list: string[]) {
  if (typeof window === "undefined") return;
  try {
    const raw = JSON.stringify(list);
    cache[key] = { raw, parsed: list };
    window.localStorage.setItem(key, raw);
    window.dispatchEvent(new CustomEvent(STORE_EVENT, { detail: { key } }));
  } catch {
    // ignore storage quota errors
  }
}

export function useListingStore() {
  const saved = useSyncExternalStore(subscribe, () => getSnapshot(SAVED_KEY), () => EMPTY);
  const compare = useSyncExternalStore(subscribe, () => getSnapshot(COMPARE_KEY), () => EMPTY);

  const toggleSaved = useCallback((slug: string) => {
    const current = getSnapshot(SAVED_KEY);
    const next = current.includes(slug) ? current.filter((s) => s !== slug) : [...current, slug];
    writeList(SAVED_KEY, next);
  }, []);

  const toggleCompare = useCallback((slug: string): boolean => {
    const current = getSnapshot(COMPARE_KEY);
    if (current.includes(slug)) {
      writeList(COMPARE_KEY, current.filter((s) => s !== slug));
      return true;
    }
    if (current.length >= MAX_COMPARE) return false;
    writeList(COMPARE_KEY, [...current, slug]);
    return true;
  }, []);

  const addCompare = useCallback((slug: string): boolean => {
    const current = getSnapshot(COMPARE_KEY);
    if (current.includes(slug)) return true;
    if (current.length >= MAX_COMPARE) return false;
    writeList(COMPARE_KEY, [...current, slug]);
    return true;
  }, []);

  const removeCompare = useCallback((slug: string) => {
    const current = getSnapshot(COMPARE_KEY);
    writeList(COMPARE_KEY, current.filter((s) => s !== slug));
  }, []);

  const clearCompare = useCallback(() => {
    writeList(COMPARE_KEY, []);
  }, []);

  return {
    saved,
    compare,
    toggleSaved,
    toggleCompare,
    addCompare,
    removeCompare,
    clearCompare,
  };
}
