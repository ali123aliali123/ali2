import { Reveal } from "@/components/ui/Reveal";
import { Eyebrow } from "@/components/ui/Eyebrow";

const pillars = [
  { value: "25", unit: "years", label: "Advising on architectural homes" },
  { value: "480", unit: "homes", label: "Placed with private clients" },
  { value: "18", unit: "markets", label: "Across the United States" },
  { value: "94", unit: "%", label: "Of clients return or refer" },
];

export function WhyHorizon() {
  return (
    <section className="relative overflow-hidden bg-navy py-20 text-ivory lg:py-28" aria-labelledby="why-title">
      <div className="shell grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
        <Reveal className="order-2 lg:order-1">
          <div className="overflow-hidden rounded-[20px]">
            <img
              src="/images/why.jpg"
              alt="Stone-clad villa with a shaded terrace"
              loading="lazy"
              decoding="async"
              className="aspect-[4/3] w-full object-cover"
            />
          </div>
        </Reveal>

        <Reveal delay={120} className="order-1 lg:order-2">
          <Eyebrow tone="dark">Why Horizon</Eyebrow>
          <h2
            id="why-title"
            className="mt-4 font-display text-[clamp(1.9rem,3.4vw,2.85rem)] font-semibold leading-[1.1] tracking-[-0.02em] text-ivory"
          >
            A Considered Approach to Every Acquisition
          </h2>
          <p className="mt-5 max-w-md text-[14.5px] leading-[1.8] text-ivory/60">
            We would rather know ten homes properly than list a hundred. That means fewer viewings, better
            information, and a negotiation that protects the things that are hard to see on paper.
          </p>

          <dl className="mt-10 grid grid-cols-2 gap-x-8 gap-y-8 border-t border-white/10 pt-8">
            {pillars.map((pillar) => (
              <div key={pillar.label}>
                <dd className="flex items-baseline gap-1.5">
                  <span className="font-display text-[30px] font-medium leading-none tracking-[-0.02em] text-ivory">
                    {pillar.value}
                  </span>
                  <span className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-champagne">
                    {pillar.unit}
                  </span>
                </dd>
                <dt className="mt-2 text-[12px] leading-relaxed text-ivory/55">{pillar.label}</dt>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}
