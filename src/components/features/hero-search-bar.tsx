"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

import { Icon } from "@/components/primitives/icon";
import { SmartLink } from "@/components/primitives/smart-link";
import { Button } from "@/components/ui/button";
import type { Area, UiStrings } from "@/lib/schema";

type HeroSearchBarProps = {
  areas: Area[];
  purposes: string[];
  searchCopy: UiStrings["search"];
  budgetRanges: UiStrings["filters"]["budgetRanges"];
};

export function HeroSearchBar({
  areas,
  purposes,
  searchCopy,
  budgetRanges,
}: HeroSearchBarProps) {
  const router = useRouter();
  const [q, setQ] = useState("");
  const [area, setArea] = useState("");
  const [purpose, setPurpose] = useState("");
  const [budget, setBudget] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const params = new URLSearchParams();
    if (q.trim()) params.set("q", q.trim());
    if (area) params.set("area", area);
    if (purpose) params.set("purpose", purpose);
    if (budget) params.set("budget", budget);
    const qs = params.toString();
    router.push(qs ? `/listings?${qs}` : "/listings");
  }

  return (
    <div className="rounded-2xl border border-border/80 bg-card/98 p-4 shadow-lg sm:p-5">
      <form
        onSubmit={handleSubmit}
        className="grid gap-3 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1fr_auto]"
      >
        <div className="relative">
          <Icon
            name="search"
            className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-muted-foreground"
          />
          <input
            type="search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder={searchCopy.keywordPlaceholder}
            aria-label={searchCopy.keywordPlaceholder}
            className="h-11 w-full rounded-lg border border-input bg-background pr-3 pl-9 text-sm text-foreground"
          />
        </div>

        <select
          value={area}
          onChange={(e) => setArea(e.target.value)}
          aria-label={searchCopy.areaAll}
          className="h-11 w-full rounded-lg border border-input bg-background px-3 text-sm text-foreground"
        >
          <option value="">{searchCopy.areaAll}</option>
          {areas.map((a) => (
            <option key={a.slug} value={a.slug}>
              {a.name}
            </option>
          ))}
        </select>

        <select
          value={purpose}
          onChange={(e) => setPurpose(e.target.value)}
          aria-label={searchCopy.purposeAll}
          className="h-11 w-full rounded-lg border border-input bg-background px-3 text-sm text-foreground"
        >
          <option value="">{searchCopy.purposeAll}</option>
          {purposes.map((p) => (
            <option key={p} value={p}>
              {p}
            </option>
          ))}
        </select>

        <select
          value={budget}
          onChange={(e) => setBudget(e.target.value)}
          aria-label={searchCopy.budgetAll}
          className="h-11 w-full rounded-lg border border-input bg-background px-3 text-sm text-foreground"
        >
          <option value="">{searchCopy.budgetAll}</option>
          {budgetRanges.map((b) => (
            <option key={b.id} value={b.id}>
              {b.label}
            </option>
          ))}
        </select>

        <Button type="submit" size="lg" className="h-11 px-6">
          <Icon name="search" className="h-4 w-4" />
          <span>{searchCopy.submitLabel}</span>
        </Button>
      </form>

      <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-border/60 pt-3">
        <span className="text-xs font-medium text-muted-foreground">
          {searchCopy.quickAreasLabel}
        </span>
        {areas.slice(0, 5).map((a) => (
          <SmartLink
            key={a.slug}
            href={`/listings?area=${a.slug}`}
            className="inline-flex min-h-8 items-center rounded-full border border-border bg-background px-3 py-1 text-xs font-medium text-foreground transition-colors hover:border-primary hover:text-primary"
          >
            {a.name}
          </SmartLink>
        ))}
      </div>
    </div>
  );
}
