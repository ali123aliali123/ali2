import { ButtonLink } from "@/components/ui/Button";

export function NotFound() {
  return (
    <div className="shell flex min-h-[70svh] flex-col items-center justify-center py-24 text-center">
      <p className="eyebrow text-champagne-700">404</p>
      <h1 className="mt-4 font-display text-[clamp(1.9rem,4vw,2.9rem)] font-semibold leading-tight tracking-[-0.02em] text-navy">
        This page has moved on
      </h1>
      <p className="mt-3 max-w-sm text-[14px] leading-relaxed text-navy/60">
        The page you were looking for is not here. Explore the portfolio instead.
      </p>
      <ButtonLink to="/properties" size="lg" className="mt-8">
        View properties
      </ButtonLink>
    </div>
  );
}
