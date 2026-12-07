import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { Reveal } from "@/components/ui/Reveal";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { services } from "@/data/services";

export function ServicesSection() {
  return (
    <section className="bg-white py-20 lg:py-28" aria-labelledby="services-title">
      <div className="shell grid gap-12 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-20">
        <Reveal>
          <Eyebrow>Services</Eyebrow>
          <h2
            id="services-title"
            className="mt-4 font-display text-[clamp(1.9rem,3.4vw,2.85rem)] font-semibold leading-[1.1] tracking-[-0.02em]"
          >
            What We Do
          </h2>
          <p className="mt-5 max-w-sm text-[14.5px] leading-[1.8] text-navy/60">
            Six disciplines, one standard of care. We stay close to a small number of clients so that every decision
            gets the attention it deserves.
          </p>
          <div className="mt-9 overflow-hidden rounded-[18px]">
            <img
              src="/images/services.jpg"
              alt="Warm dining space with timber detailing"
              loading="lazy"
              decoding="async"
              className="aspect-[4/5] w-full object-cover transition-transform duration-[1200ms] ease-calm hover:scale-[1.03]"
            />
          </div>
        </Reveal>

        <Reveal delay={120}>
          <ol className="border-t border-navy/10">
            {services.map((service, i) => (
              <li key={service.id} className="border-b border-navy/10">
                <Link to="/services" className="group flex items-start gap-5 py-6">
                  <span className="pt-1 font-mono text-[11px] text-champagne-700">0{i + 1}</span>
                  <div className="flex-1">
                    <h3 className="font-display text-[18px] font-medium tracking-[-0.01em] text-navy sm:text-[20px]">
                      {service.title}
                    </h3>
                    <p className="mt-1.5 max-w-md text-[13px] leading-relaxed text-navy/55">{service.description}</p>
                  </div>
                  <ArrowUpRight
                    className="mt-1 h-4 w-4 shrink-0 text-navy/25 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-navy"
                    aria-hidden="true"
                  />
                </Link>
              </li>
            ))}
          </ol>
        </Reveal>
      </div>
    </section>
  );
}
