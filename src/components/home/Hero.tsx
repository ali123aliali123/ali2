import { useEffect, useState } from "react";
import { ArrowRight } from "lucide-react";
import { site } from "@/data/site";
import { cn } from "@/lib/cn";
import { useScrollScrubVideo } from "@/hooks/useScrollScrubVideo";

const VIDEO_DESKTOP = "/videos/hero-scrub.mp4";
const VIDEO_MOBILE = "/videos/hero-scrub-mobile.mp4";
const POSTER = "/images/hero-poster.jpg";
const FALLBACK = "/images/hero.jpg";

/** Extra scroll distance the pinned hero travels through (300vh total). */
const TRAVEL = "200vh";

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onChange = () => setReduced(query.matches);
    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
  }, []);

  return reduced;
}

export function Hero() {
  const reducedMotion = usePrefersReducedMotion();
  const [src] = useState(() =>
    window.matchMedia("(max-width: 767px)").matches ? VIDEO_MOBILE : VIDEO_DESKTOP
  );

  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);
  const { sectionRef, videoRef, copyRef, cueRef } = useScrollScrubVideo(
    !reducedMotion && !failed
  );

  const cinematic = !reducedMotion && !failed;

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative isolate bg-navy"
      style={cinematic ? { height: `calc(100svh + ${TRAVEL})` } : undefined}
      aria-labelledby="hero-title"
    >
      <div className="sticky top-0 h-[100svh] w-full overflow-hidden">
        <img
          src={failed ? FALLBACK : POSTER}
          alt="Modern glass-walled villa with an infinity pool lit at blue hour"
          width={1168}
          height={768}
          decoding="async"
          className="hero-image absolute inset-0 h-full w-full object-cover object-center"
        />

        {cinematic && (
          <video
            ref={videoRef}
            src={src}
            poster={POSTER}
            preload="auto"
            muted
            playsInline
            disablePictureInPicture
            disableRemotePlayback
            aria-hidden="true"
            tabIndex={-1}
            onLoadedData={() => setReady(true)}
            onError={() => setFailed(true)}
            className={cn(
              "absolute inset-0 h-full w-full transform-gpu object-cover object-center transition-opacity duration-[1200ms] ease-calm",
              ready ? "opacity-100" : "opacity-0"
            )}
          />
        )}

        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-navy/65 via-navy/25 to-navy/55"
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-navy/70 to-transparent"
        />

        <div
          ref={copyRef}
          className="shell relative z-10 flex h-full flex-col items-center justify-center pb-16 pt-[100px] text-center will-change-[opacity,transform]"
        >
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

        {cinematic && !ready && (
          <div className="absolute inset-x-0 bottom-8 z-10 flex flex-col items-center gap-3 text-white/65">
            <span className="relative block h-px w-24 overflow-hidden bg-white/15">
              <span className="absolute inset-y-0 left-0 w-1/3 animate-[hero-loader_1.4s_ease-in-out_infinite] bg-champagne" />
            </span>
            <span className="font-mono text-[10px] uppercase tracking-[0.3em]">Preparing the tour</span>
          </div>
        )}

        {cinematic && ready && (
          <div
            ref={cueRef}
            aria-hidden="true"
            className="absolute inset-x-0 bottom-8 z-10 flex flex-col items-center gap-3 text-white/60"
          >
            <span className="font-mono text-[10px] uppercase tracking-[0.3em]">Scroll to explore</span>
            <span className="block h-8 w-px bg-gradient-to-b from-white/40 to-transparent" />
          </div>
        )}

        <span className="sr-only">{site.name}</span>
      </div>
    </section>
  );
}
