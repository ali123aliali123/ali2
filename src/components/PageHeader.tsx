import type { ReactNode } from "react";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { cn } from "@/lib/cn";

export function PageHeader({
  eyebrow,
  title,
  intro,
  children,
  align = "left",
  className,
}: {
  eyebrow: string;
  title: ReactNode;
  intro?: string;
  children?: ReactNode;
  align?: "left" | "center";
  className?: string;
}) {
  return (
    <header className={cn("shell pt-32 pb-10 sm:pt-36 lg:pb-14", className)}>
      <div className={cn("max-w-3xl", align === "center" && "mx-auto text-center")}>
        <Eyebrow>{eyebrow}</Eyebrow>
        <h1 className="mt-4 font-display text-[clamp(2.1rem,4.6vw,3.6rem)] font-semibold leading-[1.06] tracking-[-0.02em] text-navy">
          {title}
        </h1>
        {intro ? (
          <p className={cn("mt-5 text-[15px] leading-relaxed text-ink/60", align === "center" && "mx-auto max-w-xl")}>
            {intro}
          </p>
        ) : null}
        {children}
      </div>
    </header>
  );
}
