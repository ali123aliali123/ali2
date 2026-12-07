import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { PageHeader } from "@/components/PageHeader";
import { PropertyCard } from "@/components/property/PropertyCard";
import { PropertyFilters, defaultFilters } from "@/components/property/PropertyFilters";
import type { FilterState } from "@/components/property/PropertyFilters";
import { properties } from "@/data/properties";
import { useFavorites } from "@/lib/favorites";

function sortProperties(list: typeof properties, sort: string) {
  const sorted = [...list];
  switch (sort) {
    case "price-asc":
      return sorted.sort((a, b) => a.price - b.price);
    case "price-desc":
      return sorted.sort((a, b) => b.price - a.price);
    case "area-desc":
      return sorted.sort((a, b) => b.area - a.area);
    case "newest":
      return sorted.sort((a, b) => b.year - a.year);
    default:
      return sorted.sort((a, b) => Number(b.featured) - Number(a.featured));
  }
}

export function Properties() {
  const [params] = useSearchParams();
  const { favorites } = useFavorites();
  const [filters, setFilters] = useState<FilterState>({
    ...defaultFilters,
    saved: params.get("saved") === "1",
  });

  const results = useMemo(() => {
    const query = filters.query.trim().toLowerCase();

    const filtered = properties.filter((property) => {
      if (filters.saved && !favorites.includes(property.id)) return false;

      if (query) {
        const haystack = `${property.name} ${property.city} ${property.region} ${property.type}`.toLowerCase();
        if (!haystack.includes(query)) return false;
      }

      if (filters.location !== "any" && `${property.city}, ${property.region}` !== filters.location) return false;
      if (filters.type !== "any" && property.type !== filters.type) return false;
      if (filters.beds !== "any" && property.bedrooms < Number(filters.beds)) return false;
      if (filters.baths !== "any" && property.bathrooms < Number(filters.baths)) return false;

      if (filters.price !== "any") {
        const [min, max] = filters.price.split("-").map(Number);
        if (property.price < min) return false;
        if (max && property.price > max) return false;
      }

      return true;
    });

    return sortProperties(filtered, filters.sort);
  }, [filters, favorites]);

  return (
    <>
      <PageHeader
        eyebrow="Portfolio"
        title="Explore Our Properties"
        intro="A curated collection of architectural homes, estates, and investment properties across the United States."
      />

      <PropertyFilters
        value={filters}
        onChange={setFilters}
        resultCount={results.length}
        savedCount={favorites.length}
      />

      <section className="shell py-10 lg:py-14" aria-label="Property results">
        {results.length ? (
          <ul className="grid gap-x-5 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
            {results.map((property) => (
              <li key={property.id}>
                <PropertyCard property={property} emphasis />
                <div className="mt-3 flex items-baseline justify-between gap-3">
                  <p className="text-[12px] text-navy/50">
                    {property.bedrooms} bed · {property.bathrooms} bath · {property.area.toLocaleString("en-US")} sq ft
                  </p>
                  <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-champagne-700">
                    {property.type}
                  </span>
                </div>
              </li>
            ))}
          </ul>
        ) : (
          <div className="mx-auto max-w-md py-16 text-center">
            <p className="font-display text-[22px] font-medium text-navy">No properties match those filters</p>
            <p className="mt-2 text-[13.5px] leading-relaxed text-navy/55">
              Try widening the price range or clearing the saved filter.
            </p>
            <button
              type="button"
              onClick={() => setFilters({ ...defaultFilters })}
              className="mt-6 h-11 rounded-[10px] bg-navy px-6 text-[13px] font-medium text-ivory transition-colors hover:bg-navy-700"
            >
              Clear all filters
            </button>
          </div>
        )}
      </section>
    </>
  );
}
