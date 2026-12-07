import { PageHeader } from "@/components/PageHeader";
import { WhyHorizon } from "@/components/home/WhyHorizon";
import { TeamSection } from "@/components/home/TeamSection";
import { CtaBanner } from "@/components/home/CtaBanner";
import { Reveal } from "@/components/ui/Reveal";
import { Eyebrow } from "@/components/ui/Eyebrow";

const values = [
  {
    title: "Discretion",
    body: "Many of the homes we represent are never advertised. Quiet representation protects both the property and the seller.",
  },
  {
    title: "Evidence",
    body: "Every recommendation is backed by comparable sales, holding costs, and a view on where the market is heading.",
  },
  {
    title: "Craft",
    body: "We are interested in how a building is made — the light, the materials, the plan. It is the only way to value it honestly.",
  },
];

export function About() {
  return (
    <>
      <PageHeader
        eyebrow="About Us"
        title="A Practice Built on Architecture"
        intro="Horizon Properties was founded in 1998 to represent a small number of exceptional homes with the care they deserve."
      />

      <section className="shell pb-20 pt-4 lg:pb-24" aria-label="Our studio">
        <div className="flex items-stretch gap-3">
          <div className="relative flex-1 overflow-hidden rounded-[20px]">
            <img
              src="/images/about-main.jpg"
              alt="Modern stone and glass residence with an infinity pool"
              width={1400}
              height={933}
              loading="eager"
              decoding="async"
              className="aspect-[16/9] w-full object-cover"
            />
          </div>
          <div className="hidden w-[90px] overflow-hidden rounded-[20px] sm:block lg:w-[120px]">
            <img
              src="/images/about-side.jpg"
              alt=""
              aria-hidden="true"
              loading="lazy"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </section>

      <section className="bg-white py-20 lg:py-24" aria-labelledby="approach-title">
        <div className="shell grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-20">
          <Reveal>
            <Eyebrow>Our Approach</Eyebrow>
            <h2
              id="approach-title"
              className="mt-4 font-display text-[clamp(1.8rem,3.2vw,2.6rem)] font-semibold leading-[1.12] tracking-[-0.02em]"
            >
              Fewer listings, understood completely
            </h2>
          </Reveal>
          <Reveal delay={120} className="space-y-5 text-[14.5px] leading-[1.85] text-navy/65">
            <p>
              We take on a limited number of properties each year. That constraint is deliberate: it lets us know the
              morning light in every principal room, the way a plan behaves for a family, and the questions a surveyor
              will ask before anyone else does.
            </p>
            <p>
              For buyers, it means fewer viewings that waste your afternoon and a shortlist that actually fits. For
              sellers, it means a considered marketing campaign — architectural photography, a printed folio, and
              introductions to the right people rather than the widest possible audience.
            </p>
            <p>
              Our advisors work across the United States, from the California coast to the Texas hill country, and
              hold a simple view: a home is worth what someone will genuinely pay for it, and our job is to make sure
              both sides understand why.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="shell py-20 lg:py-24" aria-labelledby="values-title">
        <Reveal>
          <Eyebrow>Values</Eyebrow>
          <h2
            id="values-title"
            className="mt-4 font-display text-[clamp(1.8rem,3.2vw,2.6rem)] font-semibold leading-[1.12] tracking-[-0.02em]"
          >
            What We Hold To
          </h2>
        </Reveal>
        <ul className="mt-10 grid gap-8 border-t border-navy/10 pt-10 sm:grid-cols-3 sm:gap-10">
          {values.map((value, index) => (
            <Reveal as="li" key={value.title} delay={index * 80}>
              <p className="font-mono text-[11px] text-champagne-700">0{index + 1}</p>
              <h3 className="mt-3 font-display text-[19px] font-medium text-navy">{value.title}</h3>
              <p className="mt-2 text-[13.5px] leading-relaxed text-navy/60">{value.body}</p>
            </Reveal>
          ))}
        </ul>
      </section>

      <WhyHorizon />
      <TeamSection />
      <CtaBanner />
    </>
  );
}
