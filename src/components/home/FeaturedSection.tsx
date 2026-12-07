import { Reveal } from "@/components/ui/Reveal";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { featuredProperties } from "@/data/properties";
import { PropertyCarousel } from "@/components/property/PropertyCarousel";

export function FeaturedSection() {
  return (
    <section id="featured" className="shell scroll-mt-24 py-16 lg:py-24" aria-labelledby="featured-title">
      <Reveal className="text-center">
        <Eyebrow>Featured</Eyebrow>
        <h2
          id="featured-title"
          className="mt-4 font-display text-[clamp(1.9rem,3.4vw,2.85rem)] font-semibold leading-[1.1] tracking-[-0.02em]"
        >
          Featured Properties
        </h2>
      </Reveal>

      <Reveal delay={100} className="mt-10 lg:mt-12">
        <PropertyCarousel properties={featuredProperties} />
      </Reveal>

      <div className="mt-8 flex justify-center">
        <Link
          to="/properties"
          className="group inline-flex items-center gap-2 text-[12.5px] font-medium tracking-[0.02em] text-navy/70 transition-colors hover:text-navy"
        >
          View the full portfolio
          <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}
