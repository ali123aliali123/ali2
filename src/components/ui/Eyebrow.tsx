import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

export function Eyebrow({
  children,
  tone = "light",
  className,
}: {
  children: ReactNode;
  tone?: "light" | "dark";
  className?: string;
}) {
  return (
    <p className={cn("eyebrow", tone === "dark" ? "text-champagne" : "text-champagne-700", className)}>
      {children}
    </p>
  );
}
