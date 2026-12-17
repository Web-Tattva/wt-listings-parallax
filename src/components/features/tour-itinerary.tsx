import { Icon } from "@/components/primitives/icon";
import type { Listing } from "@/lib/schema";

type TourItineraryProps = {
  title: string;
  itinerary: NonNullable<Listing["itinerary"]>;
};

export function TourItinerary({ title, itinerary }: TourItineraryProps) {
  return (
    <div>
      <h2 className="font-heading text-xl font-bold text-foreground sm:text-2xl">{title}</h2>
      <ol className="mt-5 space-y-4 border-l-2 border-primary/30 pl-5">
        {itinerary.map((step) => (
          <li
            key={`${step.day}-${step.title}`}
            className="relative rounded-xl border border-border bg-card p-4 shadow-sm sm:p-5"
          >
            <span
              aria-hidden="true"
              className="absolute top-5 -left-[1.72rem] h-3 w-3 rounded-full border-2 border-background bg-primary"
            />
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-accent px-2.5 py-0.5 text-xs font-semibold text-accent-foreground">
                <Icon name="calendar" className="h-3.5 w-3.5" />
                {step.day}
              </span>
              {step.location ? (
                <span className="inline-flex items-center gap-1 text-xs text-muted-foreground">
                  <Icon name="map-pin" className="h-3.5 w-3.5 text-primary" />
                  {step.location}
                </span>
              ) : null}
            </div>
            <h3 className="mt-2 font-heading text-base font-semibold text-foreground sm:text-lg">
              {step.title}
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
              {step.description}
            </p>
            {step.stay || step.meals ? (
              <div className="mt-3 flex flex-wrap gap-3 border-t border-border/60 pt-2.5 text-xs text-muted-foreground">
                {step.stay ? (
                  <span className="inline-flex items-center gap-1">
                    <Icon name="bed" className="h-3.5 w-3.5 text-primary" />
                    {step.stay}
                  </span>
                ) : null}
                {step.meals ? (
                  <span className="inline-flex items-center gap-1">
                    <Icon name="utensils" className="h-3.5 w-3.5 text-primary" />
                    {step.meals}
                  </span>
                ) : null}
              </div>
            ) : null}
          </li>
        ))}
      </ol>
    </div>
  );
}
