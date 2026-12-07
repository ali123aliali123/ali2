import { Link } from "react-router-dom";
import { cn } from "@/lib/cn";

export function LogoMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 34 36"
      fill="none"
      aria-hidden="true"
      className={cn("h-9 w-[34px] shrink-0 text-champagne", className)}
    >
      <path d="M2.5 34V13.2L10 4.5V34" stroke="currentColor" strokeWidth="1.25" strokeLinejoin="round" />
      <path d="M13.5 34V9.5l7.5 5.2V34" stroke="currentColor" strokeWidth="1.25" strokeLinejoin="round" />
      <path d="M24.5 34V16.5L31.5 21v13" stroke="currentColor" strokeWidth="1.25" strokeLinejoin="round" />
      <path d="M6.2 20.5h1.6M6.5 25h1.6M6.5 29.5h1.6" stroke="currentColor" strokeWidth="1.1" />
    </svg>
  );
}

export function Logo({
  tone = "light",
  className,
  onClick,
}: {
  tone?: "light" | "dark";
  className?: string;
  onClick?: () => void;
}) {
  return (
    <Link
      to="/"
      onClick={onClick}
      aria-label="Horizon Properties — home"
      className={cn("group flex items-center gap-2.5", className)}
    >
      <LogoMark />
      <span className="leading-[1.05]">
        <span
          className={cn(
            "block font-display text-[17px] font-semibold tracking-[0.12em] transition-colors duration-300",
            tone === "light" ? "text-white" : "text-navy"
          )}
        >
          HORIZON
        </span>
        <span
          className={cn(
            "mt-1 block font-mono text-[9px] uppercase tracking-[0.34em]",
            tone === "light" ? "text-white/70" : "text-navy/60"
          )}
        >
          Properties
        </span>
      </span>
    </Link>
  );
}
