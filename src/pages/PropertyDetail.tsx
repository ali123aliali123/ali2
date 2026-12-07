import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  Bath,
  BedDouble,
  Building2,
  Calendar,
  Check,
  Mail,
  MapPin,
  Maximize,
  Phone,
  Trees,
} from "lucide-react";
import { getProperty, similarProperties } from "@/data/properties";
import { PropertyGallery } from "@/components/property/PropertyGallery";
import { PropertyCard } from "@/components/property/PropertyCard";
import { FavoriteButton } from "@/components/property/FavoriteButton";
import { useContact } from "@/lib/contact";
import { formatArea, formatPrice, formatPriceShort } from "@/lib/format";
import { NotFound } from "./NotFound";

export function PropertyDetail() {
  const { slug } = useParams();
  const property = slug ? getProperty(slug) : undefined;
  const { open } = useContact();

  if (!property) return <NotFound />;

  const similar = similarProperties(property, 3);
  const specs = [
    { Icon: BedDouble, label: "Bedrooms", value: String(property.bedrooms) },
    { Icon: Bath, label: "Bathrooms", value: String(property.bathrooms) },
    { Icon: Maximize, label: "Interior", value: formatArea(property.area) },
    { Icon: Trees, label: "Lot", value: property.lot },
    { Icon: Calendar, label: "Built", value: String(property.year) },
    { Icon: Building2, label: "Type", value: property.type },
  ];

  const requestViewing = () =>
    open({ mode: "viewing", propertyName: property.name, agentName: property.agent.name });

  return (
    <div className="pb-24 lg:pb-16">
      <div className="shell pt-28 lg:pt-32">
        <Link
          to="/properties"
          className="inline-flex items-center gap-2 text-[12px] text-navy/55 transition-colors hover:text-navy"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          All properties
        </Link>

        <div className="mt-6 grid gap-10 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)] lg:gap-14">
          <div className="min-w-0">
            <div className="flex items-start justify-between gap-4">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-champagne/15 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-champagne-700">
                    {property.status}
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-navy/40">
                    {property.type}
                  </span>
                </div>
                <h1 className="mt-3 font-display text-[clamp(1.85rem,3.6vw,2.85rem)] font-semibold leading-[1.08] tracking-[-0.02em] text-navy">
                  {property.name}
                </h1>
                <p className="mt-2 flex items-center gap-1.5 text-[13px] text-navy/55">
                  <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                  {property.city}, {property.region}, {property.country}
                </p>
              </div>
              <FavoriteButton
                propertyId={property.id}
                propertyName={property.name}
                className="mt-1 shrink-0 border-navy/20 bg-transparent text-navy hover:bg-navy hover:text-ivory"
              />
            </div>

            <div className="mt-7">
              <PropertyGallery images={property.images} name={property.name} />
            </div>

            <dl className="mt-10 grid grid-cols-2 gap-x-4 gap-y-5 rounded-[16px] border border-navy/10 p-5 sm:grid-cols-3">
              {specs.map(({ Icon, label, value }) => (
                <div key={label} className="flex items-center gap-3">
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-navy/[0.04] text-navy/70">
                    <Icon className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <dt className="text-[10px] uppercase tracking-[0.14em] text-navy/40">{label}</dt>
                    <dd className="truncate text-[13.5px] font-medium text-navy">{value}</dd>
                  </div>
                </div>
              ))}
            </dl>

            <div className="mt-10">
              <h2 className="font-display text-[20px] font-medium text-navy">About this property</h2>
              <div className="mt-4 space-y-4 text-[14.5px] leading-[1.85] text-navy/65">
                {property.description.map((paragraph) => (
                  <p key={paragraph.slice(0, 24)}>{paragraph}</p>
                ))}
              </div>
            </div>

            <div className="mt-10 grid gap-10 sm:grid-cols-2">
              <div>
                <h2 className="font-display text-[18px] font-medium text-navy">Key features</h2>
                <ul className="mt-4 space-y-2.5">
                  {property.features.map((feature) => (
                    <li key={feature} className="flex gap-2 text-[13.5px] leading-relaxed text-navy/65">
                      <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-champagne-700" aria-hidden="true" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h2 className="font-display text-[18px] font-medium text-navy">Amenities</h2>
                <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2.5">
                  {property.amenities.map((amenity) => (
                    <li key={amenity} className="text-[13px] leading-relaxed text-navy/60">
                      {amenity}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <aside className="lg:sticky lg:top-28 lg:self-start">
            <div className="rounded-[18px] border border-navy/10 bg-white p-6">
              <p className="eyebrow text-champagne-700">Guide price</p>
              <p className="mt-2 font-display text-[30px] font-semibold leading-none tracking-[-0.02em] text-navy">
                {formatPrice(property.price)}
              </p>
              <p className="mt-2 text-[12.5px] leading-relaxed text-navy/45">{property.tagline}</p>

              <div className="mt-5 space-y-2">
                <button
                  type="button"
                  onClick={requestViewing}
                  className="h-11 w-full rounded-[10px] bg-navy text-[13px] font-medium text-ivory transition-colors hover:bg-navy-700"
                >
                  Schedule a viewing
                </button>
                <button
                  type="button"
                  onClick={() =>
                    open({ mode: "agent", propertyName: property.name, agentName: property.agent.name })
                  }
                  className="h-11 w-full rounded-[10px] border border-navy/20 text-[13px] font-medium text-navy transition-colors hover:bg-navy hover:text-ivory"
                >
                  Contact agent
                </button>
              </div>

              <div className="mt-6 flex items-center gap-3 border-t border-navy/10 pt-5">
                <img
                  src={property.agent.photo}
                  alt=""
                  className="h-12 w-12 rounded-full object-cover"
                  loading="lazy"
                />
                <div className="min-w-0">
                  <p className="truncate text-[13px] font-medium text-navy">{property.agent.name}</p>
                  <p className="truncate text-[11.5px] text-navy/50">{property.agent.role}</p>
                </div>
              </div>

              <div className="mt-4 flex flex-col gap-2">
                <a
                  href={`tel:${property.agent.phone.replace(/[^\d+]/g, "")}`}
                  className="inline-flex items-center gap-2 text-[12.5px] text-navy/60 transition-colors hover:text-navy"
                >
                  <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                  {property.agent.phone}
                </a>
                <a
                  href={`mailto:${property.agent.email}`}
                  className="inline-flex items-center gap-2 text-[12.5px] text-navy/60 transition-colors hover:text-navy"
                >
                  <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                  {property.agent.email}
                </a>
              </div>
            </div>
          </aside>
        </div>
      </div>

      <section className="shell mt-16 lg:mt-20" aria-labelledby="similar-title">
        <div className="flex items-end justify-between gap-4">
          <h2 id="similar-title" className="font-display text-[clamp(1.4rem,2.4vw,1.9rem)] font-semibold tracking-[-0.02em] text-navy">
            Similar properties
          </h2>
          <Link to="/properties" className="text-[12px] text-navy/55 hover:text-navy">View all</Link>
        </div>
        <ul className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {similar.map((item) => (
            <li key={item.id}><PropertyCard property={item} emphasis /></li>
          ))}
        </ul>
      </section>

      <div className="fixed inset-x-0 bottom-0 z-40 flex items-center justify-between gap-3 border-t border-navy/10 bg-ivory/95 px-4 py-3 backdrop-blur-md lg:hidden">
        <div>
          <p className="font-display text-[16px] font-semibold leading-none text-navy">{formatPriceShort(property.price)}</p>
          <p className="mt-1 text-[10.5px] text-navy/45">{property.city}, {property.region}</p>
        </div>
        <button
          type="button"
          onClick={requestViewing}
          className="h-11 shrink-0 rounded-[10px] bg-navy px-5 text-[12.5px] font-medium text-ivory"
        >
          Schedule viewing
        </button>
      </div>
    </div>
  );
}
