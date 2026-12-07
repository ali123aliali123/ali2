import { ArrowRight } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { Reveal } from "@/components/ui/Reveal";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { services } from "@/data/services";
import { CtaBanner } from "@/components/home/CtaBanner";

const steps = [
  { title: "Consultation", body: "A conversation about what you need, the timeline, and the numbers that matter to you." },
  { title: "Curated shortlist", body: "We present a small set of properties — or a marketing plan — with the reasoning behind each." },
  { title: "Negotiation & close", body: "We handle the offer, the inspection, and the paperwork, and stay involved until keys change hands." },
];

export function Services() {
  return (
    <>
      <PageHeader
        eyebrow="Services"
        title="How We Work"
        intro="Six disciplines that cover the full life of a property — from the first valuation to the day you hand over the keys."
      />

      <section className="shell pb-20 lg:pb-24" aria-label="Service list">
        <ol className="border-t border-navy/10">
          {services.map((service, index) => (
            <Reveal as="li" key={service.id} delay={index * 50} className="border-b border-navy/10">
              <div className="grid gap-4 py-8 sm:grid-cols-[auto_minmax(0,0.8fr)_minmax(0,1.2fr)] sm:gap-8 sm:py-10">
                <span className="font-mono text-[11px] text-champagne-700 sm:pt-1.5">0{index + 1}</span>
                <h2 className="font-display text-[20px] font-medium tracking-[-0.01em] text-navy sm:text-[22px]">
                  {service.title}
                </h2>
                <p className="max-w-xl text-[13.5px] leading-[1.8] text-navy/60">{service.detail}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </section>

      <section className="bg-white py-20 lg:py-24" aria-labelledby="process-title">
        <div className="shell">
          <Reveal>
            <Eyebrow>The Process</Eyebrow>
            <h2
              id="process-title"
              className="mt-4 max-w-xl font-display text-[clamp(1.8rem,3.2vw,2.6rem)] font-semibold leading-[1.12] tracking-[-0.02em]"
            >
              Three steps, no surprises
            </h2>
          </Reveal>

          <ol className="mt-12 grid gap-8 sm:grid-cols-3 sm:gap-10">
            {steps.map((step, index) => (
              <Reveal as="li" key={step.title} delay={index * 90} className="relative">
                <div className="flex items-center gap-3">
                  <span className="flex h-9 w-9 items-center justify-center rounded-full border border-champagne/50 font-mono text-[11px] text-champagne-700">
                    {index + 1}
                  </span>
                  <span aria-hidden="true" className="h-px flex-1 bg-navy/10" />
                </div>
                <h3 className="mt-4 font-display text-[18px] font-medium text-navy">{step.title}</h3>
                <p className="mt-2 text-[13.5px] leading-relaxed text-navy/60">{step.body}</p>
              </Reveal>
            ))}
          </ol>

          <Reveal delay={120} className="mt-14 overflow-hidden rounded-[20px]">
            <img
              src="/images/why.jpg"
              alt="Stone villa with a shaded terrace"
              loading="lazy"
              decoding="async"
              className="aspect-[21/9] w-full object-cover"
            />
          </Reveal>
        </div>
      </section>

      <CtaBanner className="pt-20 lg:pt-24" />
    </>
  );
}
