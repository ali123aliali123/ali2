import { Search, SlidersHorizontal, X } from "lucide-react";
import { locations, propertyTypes } from "@/data/properties";
import { cn } from "@/lib/cn";

export interface FilterState {
  query: string;
  location: string;
  type: string;
  price: string;
  beds: string;
  baths: string;
  sort: string;
  saved: boolean;
}

export const defaultFilters: FilterState = {
  query: "",
  location: "any",
  type: "any",
  price: "any",
  beds: "any",
  baths: "any",
  sort: "featured",
  saved: false,
};

const priceOptions = [
  { value: "any", label: "Any price" },
  { value: "0-2000000", label: "Under $2M" },
  { value: "2000000-3500000", label: "$2M – $3.5M" },
  { value: "3500000-5000000", label: "$3.5M – $5M" },
  { value: "5000000-0", label: "$5M and above" },
];

const sortOptions = [
  { value: "featured", label: "Featured first" },
  { value: "price-asc", label: "Price: low to high" },
  { value: "price-desc", label: "Price: high to low" },
  { value: "area-desc", label: "Largest first" },
  { value: "newest", label: "Newest builds" },
];

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="flex min-w-0 flex-col gap-1.5">
      <span className="text-[10px] font-medium uppercase tracking-[0.16em] text-navy/40">{label}</span>
      {children}
    </label>
  );
}

const controlClass =
  "h-10 w-full appearance-none rounded-[8px] border border-navy/15 bg-white px-3 pr-8 text-[12.5px] text-navy outline-none transition-colors focus:border-champagne";

export function PropertyFilters({
  value,
  onChange,
  resultCount,
  savedCount,
}: {
  value: FilterState;
  onChange: (next: FilterState) => void;
  resultCount: number;
  savedCount: number;
}) {
  const set = <K extends keyof FilterState>(key: K, next: FilterState[K]) => onChange({ ...value, [key]: next });

  const dirty =
    value.query !== "" ||
    value.location !== "any" ||
    value.type !== "any" ||
    value.price !== "any" ||
    value.beds !== "any" ||
    value.baths !== "any" ||
    value.saved;

  return (
    <div className="border-y border-navy/10 bg-ivory/95 py-4 backdrop-blur-md lg:sticky lg:top-[70px] lg:z-30">
      <div className="shell">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:gap-5">
          <div className="relative flex-1">
            <label htmlFor="property-search" className="sr-only">
              Search properties
            </label>
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-navy/35"
              aria-hidden="true"
            />
            <input
              id="property-search"
              type="search"
              value={value.query}
              onChange={(event) => set("query", event.target.value)}
              placeholder="Search by name, city or type"
              className="h-10 w-full rounded-[8px] border border-navy/15 bg-white pl-9 pr-3 text-[13px] text-navy outline-none transition-colors placeholder:text-navy/35 focus:border-champagne"
            />
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:flex lg:items-end lg:gap-4">
            <Field label="Location">
              <select
                value={value.location}
                onChange={(event) => set("location", event.target.value)}
                className={controlClass}
              >
                <option value="any">All locations</option>
                {locations.map((location) => (
                  <option key={location} value={location}>
                    {location}
                  </option>
                ))}
              </select>
            </Field>

            <Field label="Type">
              <select value={value.type} onChange={(event) => set("type", event.target.value)} className={controlClass}>
                <option value="any">All types</option>
                {propertyTypes.map((type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </select>
            </Field>

            <Field label="Price">
              <select
                value={value.price}
                onChange={(event) => set("price", event.target.value)}
                className={controlClass}
              >
                {priceOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </Field>

            <Field label="Bedrooms">
              <select value={value.beds} onChange={(event) => set("beds", event.target.value)} className={controlClass}>
                <option value="any">Any</option>
                <option value="3">3+</option>
                <option value="4">4+</option>
                <option value="5">5+</option>
                <option value="6">6+</option>
              </select>
            </Field>

            <Field label="Bathrooms">
              <select value={value.baths} onChange={(event) => set("baths", event.target.value)} className={controlClass}>
                <option value="any">Any</option>
                <option value="3">3+</option>
                <option value="4">4+</option>
                <option value="5">5+</option>
                <option value="6">6+</option>
              </select>
            </Field>

            <Field label="Sort by">
              <select value={value.sort} onChange={(event) => set("sort", event.target.value)} className={controlClass}>
                {sortOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </Field>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <p className="text-[11.5px] text-navy/50" aria-live="polite">
            {resultCount} {resultCount === 1 ? "property" : "properties"}
            {value.saved ? " saved" : ""}
          </p>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => set("saved", !value.saved)}
              aria-pressed={value.saved}
              className={cn(
                "inline-flex h-8 items-center gap-1.5 rounded-full border px-3 text-[11.5px] font-medium transition-colors",
                value.saved
                  ? "border-champagne bg-champagne/15 text-navy"
                  : "border-navy/15 text-navy/60 hover:border-navy/40"
              )}
            >
              Saved{savedCount ? ` (${savedCount})` : ""}
            </button>

            {dirty ? (
              <button
                type="button"
                onClick={() => onChange({ ...defaultFilters })}
                className="inline-flex h-8 items-center gap-1.5 rounded-full border border-navy/15 px-3 text-[11.5px] font-medium text-navy/60 transition-colors hover:border-navy/40 hover:text-navy"
              >
                <X className="h-3 w-3" aria-hidden="true" />
                Clear
              </button>
            ) : (
              <span className="inline-flex h-8 items-center gap-1.5 rounded-full border border-navy/10 px-3 text-[11.5px] text-navy/35">
                <SlidersHorizontal className="h-3 w-3" aria-hidden="true" />
                Filters
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
