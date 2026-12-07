import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { Reveal } from "@/components/ui/Reveal";
import { Eyebrow } from "@/components/ui/Eyebrow";

export function AboutSection() {
  return (
    <section className="shell py-20 lg:py-28" aria-labelledby="about-title">
      <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
        <Reveal>
          <Eyebrow>About Us</Eyebrow>
          <h2
            id="about-title"
            className="mt-4 font-display text-[clamp(1.9rem,3.4vw,2.85rem)] font-semibold leading-[1.1] tracking-[-0.02em]"
          >
            Who We Are
          </h2>
          <p className="mt-6 max-w-[440px] text-[15px] leading-[1.8] text-navy/65">
            At Horizon Properties, we connect people with extraordinary homes and smart investments. Integrity,
            transparency, and client satisfaction are at the heart of everything we do.
          </p>
          <Link
            to="/about"
            className="group relative mt-9 inline-flex h-[50px] items-center overflow-hidden rounded-[10px] bg-navy px-7 text-[13px] font-medium text-ivory"
          >
            <span
              aria-hidden="true"
              className="absolute inset-0 translate-x-[-101%] bg-champagne transition-transform duration-500 ease-calm group-hover:translate-x-0"
            />
            <span className="relative z-10 flex items-center gap-2 transition-colors duration-300 group-hover:text-navy">
              Learn More
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
            </span>
          </Link>
        </Reveal>

        <Reveal delay={140} className="relative">
          <div className="flex items-stretch gap-3">
            <div className="relative flex-1 overflow-hidden rounded-[20px]">
              <img
                src="/images/about-main.jpg"
                alt="Modern glass residence with a pool and palm garden"
                width={900}
                height={675}
                loading="lazy"
                decoding="async"
                className="aspect-[4/3] w-full object-cover transition-transform duration-[1200ms] ease-calm group-hover:scale-[1.04] hover:scale-[1.04]"
              />
            </div>
            <div className="relative hidden w-[84px] overflow-hidden rounded-[20px] sm:block lg:w-[104px]">
              <img
                src="/images/about-side.jpg"
                alt=""
                aria-hidden="true"
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-[1200ms] ease-calm hover:scale-[1.05]"
              />
            </div>
          </div>

          <Link
            to="/properties"
            aria-label="Explore our properties"
            className="group absolute bottom-4 right-4 flex h-14 w-14 items-center justify-center rounded-full bg-white text-navy shadow-[0_10px_30px_rgba(10,17,40,0.18)] transition-colors duration-500 hover:bg-navy sm:bottom-auto sm:right-[86px] sm:top-1/2 sm:-translate-y-1/2 lg:right-[106px]"
          >
            <ArrowRight className="h-4 w-4 transition-all duration-500 group-hover:translate-x-1 group-hover:text-ivory" aria-hidden="true" />
            <span className="sr-only">Explore our properties</span>
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
