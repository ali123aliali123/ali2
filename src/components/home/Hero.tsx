import { ArrowRight } from "lucide-react";
import { site } from "@/data/site";

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-navy" aria-labelledby="hero-title">
      <div className="absolute inset-0">
        <img
          src="/images/hero.jpg"
          alt="Modern glass-walled villa with an infinity pool lit at blue hour"
          width={2200}
          height={1466}
          decoding="async"
          className="hero-image h-full w-full object-cover object-center"
        />
      </div>

      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-navy/85 via-navy/35 to-navy/5"
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-navy/70 to-transparent"
      />

      <div className="shell relative z-10 flex min-h-[82svh] flex-col items-center justify-center pb-16 pt-[100px] text-center sm:min-h-[88svh] lg:min-h-[90svh]">
        <h1
          id="hero-title"
          className="max-w-[15ch] animate-fade-up font-display text-[clamp(2.35rem,6.2vw,4.9rem)] font-semibold leading-[1.04] tracking-[-0.028em] text-white text-shadow-hero"
        >
          Discover Exceptional Homes &amp; Investments
        </h1>
        <p className="mt-6 max-w-[540px] animate-fade-up text-[14.5px] leading-[1.75] text-white/85 [animation-delay:160ms] sm:text-[16.5px]">
          Premium properties in prime locations. Find your dream home or the perfect investment with confidence.
        </p>
        <a
          href="#featured"
          className="group mt-10 inline-flex animate-fade-up items-center gap-2 text-[11px] font-medium uppercase tracking-[0.24em] text-white/70 transition-colors [animation-delay:320ms] hover:text-white"
        >
          Explore the collection
          <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
        </a>
      </div>

      <span className="sr-only">{site.name}</span>
    </section>
  );
}
