import type { ButtonHTMLAttributes, ReactNode } from "react";
import { Link } from "react-router-dom";
import { cn } from "@/lib/cn";

type Variant = "primary" | "champagne" | "outlineLight" | "outlineDark" | "ghost";
type Size = "sm" | "md" | "lg";

const sizes: Record<Size, string> = {
  sm: "h-9 px-4 text-[12.5px]",
  md: "h-11 px-5 text-[13px]",
  lg: "h-[52px] px-7 text-[13.5px]",
};

const variants: Record<Variant, { shell: string; wipe: string; label: string }> = {
  primary: {
    shell: "bg-navy text-ivory",
    wipe: "bg-champagne",
    label: "group-hover:text-navy",
  },
  champagne: {
    shell: "bg-champagne text-navy",
    wipe: "bg-navy",
    label: "group-hover:text-ivory",
  },
  outlineLight: {
    shell: "border border-white/35 text-white",
    wipe: "bg-white",
    label: "group-hover:text-navy",
  },
  outlineDark: {
    shell: "border border-navy/25 text-navy",
    wipe: "bg-navy",
    label: "group-hover:text-ivory",
  },
  ghost: {
    shell: "text-navy",
    wipe: "bg-navy/5",
    label: "",
  },
};

function classes(variant: Variant, size: Size, className?: string) {
  return cn(
    "group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-[10px] font-medium tracking-[0.01em] transition-colors duration-500 ease-calm",
    sizes[size],
    variants[variant].shell,
    className
  );
}

function Inner({ children, variant }: { variant: Variant; children: ReactNode }) {
  return (
    <>
      <span
        aria-hidden="true"
        className={cn(
          "absolute inset-0 translate-x-[-101%] transition-transform duration-500 ease-calm group-hover:translate-x-0",
          variants[variant].wipe
        )}
      />
      <span
        className={cn(
          "relative z-10 inline-flex items-center gap-2 transition-colors duration-300",
          variants[variant].label
        )}
      >
        {children}
      </span>
    </>
  );
}

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
  children: ReactNode;
}

export function Button({ variant = "primary", size = "md", className, children, ...rest }: ButtonProps) {
  return (
    <button type="button" className={cn(classes(variant, size, className))} {...rest}>
      <span
        aria-hidden="true"
        className={cn(
          "absolute inset-0 translate-x-[-101%] transition-transform duration-500 ease-calm group-hover:translate-x-0",
          variants[variant].wipe
        )}
      />
      <span className={cn("relative z-10 flex items-center gap-2", variants[variant].label)}>{children}</span>
    </button>
  );
}

interface ButtonLinkProps {
  to: string;
  variant?: Variant;
  size?: Size;
  className?: string;
  children: ReactNode;
  "aria-label"?: string;
}

export function ButtonLink({ to, variant = "primary", size = "md", className, children, ...rest }: ButtonLinkProps) {
  return (
    <Link to={to} className={cn(classes(variant, size, className))} {...rest}>
      <span
        aria-hidden="true"
        className={cn(
          "absolute inset-0 translate-x-[-101%] transition-transform duration-500 ease-calm group-hover:translate-x-0",
          variants[variant].wipe
        )}
      />
      <span className={cn("relative z-10 flex items-center gap-2", variants[variant].label)}>{children}</span>
    </Link>
  );
}
