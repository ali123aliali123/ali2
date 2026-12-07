import { MapPin } from "lucide-react";
import { Link } from "react-router-dom";
import { cn } from "@/lib/cn";
import { formatPriceShort } from "@/lib/format";
import type { Property } from "@/data/properties";
import { FavoriteButton } from "./FavoriteButton";

export function PropertyCard({
  property,
  emphasis = false,
  className,
}: {
  property: Property;
  emphasis?: boolean;
  className?: string;
}) {
  return (
    <article
      className={cn(
        "group relative overflow-hidden rounded-[18px] bg-navy",
        emphasis ? "aspect-[4/3]" : "aspect-[3/4]",
        className
      )}
    >
      <img
        src={property.images[0].src}
        alt={property.images[0].alt}
        loading="lazy"
        decoding="async"
        className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1100ms] ease-calm group-hover:scale-[1.05]"
      />
      <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-navy/90 via-navy/20 to-transparent" />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-navy/0 transition-colors duration-500 group-hover:bg-navy/10"
      />

      <FavoriteButton
        propertyId={property.id}
        propertyName={property.name}
        className="absolute right-3 top-3 z-20"
      />

      <div
        className={cn(
          "card-meta absolute inset-x-0 bottom-0 z-10 flex items-end justify-between gap-3 p-4 sm:p-5",
          emphasis && "card-meta-static"
        )}
      >
        <div className="min-w-0">
          <h3 className="line-clamp-2 font-display text-[15.5px] font-medium leading-tight text-white sm:text-[17px]">
            {property.name}
          </h3>
          <p className="mt-1 flex items-center gap-1 text-[11px] text-white/75">
            <MapPin className="h-3 w-3 shrink-0" aria-hidden="true" />
            <span className="truncate">
              {property.city}, {property.region}
            </span>
          </p>
        </div>
        <span className="shrink-0 text-[12.5px] font-medium text-white">
          {formatPriceShort(property.price)}
        </span>
      </div>

      <Link
        to={`/properties/${property.slug}`}
        className="absolute inset-0 z-10"
        aria-label={`View ${property.name} in ${property.city}, ${property.region}`}
      />
    </article>
  );
}
