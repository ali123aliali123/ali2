import { ArrowRight, KeyRound } from "lucide-react";
import { useContact } from "@/lib/contact";
import { cn } from "@/lib/cn";

export function CtaBanner({ className }: { className?: string }) {
  const { open } = useContact();

  return (
    <section className={cn("shell pb-20 lg:pb-24", className)} aria-labelledby="cta-title">
      <div className="rounded-[22px] bg-mist px-6 py-8 sm:px-9 lg:px-12 lg:py-9">
        <div className="flex flex-col gap-7 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-5">
            <span className="flex h-[52px] w-[52px] shrink-0 items-center justify-center rounded-full border border-navy/10 bg-white/70 text-navy">
              <KeyRound className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
            </span>
            <div>
              <h2
                id="cta-title"
                className="font-display text-[clamp(1.15rem,2.1vw,1.55rem)] font-semibold leading-snug tracking-[-0.015em] text-navy"
              >
                Ready to Find Your Perfect Property?
              </h2>
              <p className="mt-1 text-[13px] text-navy/55">
                Let our experts guide you to the right home or investment.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => open({ mode: "general" })}
            className="group relative inline-flex h-[46px] shrink-0 items-center justify-center overflow-hidden rounded-[10px] bg-navy px-6 text-[13px] font-medium text-ivory"
          >
            <span
              aria-hidden="true"
              className="absolute inset-0 translate-x-[-101%] bg-champagne transition-transform duration-500 ease-calm group-hover:translate-x-0"
            />
            <span className="relative z-10 flex items-center gap-2 transition-colors duration-300 group-hover:text-navy">
              Get in Touch
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
            </span>
          </button>
        </div>
      </div>
    </section>
  );
}
