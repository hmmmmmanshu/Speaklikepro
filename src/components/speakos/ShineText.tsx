import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * Renders its children as normal, then lays an identical copy on top whose
 * only visible pixels are a moving highlight. The copy spans the full line,
 * so the shine crosses every word in one continuous sweep while the
 * original colours underneath stay intact.
 *
 * tone="light" uses a brighter band for text on a dark background.
 */
export const ShineText = ({
  children,
  className,
  tone = "dark",
}: {
  children: ReactNode;
  className?: string;
  tone?: "dark" | "light";
}) => (
  <span className={cn("relative inline-block", className)}>
    {children}
    <span
      aria-hidden="true"
      className={cn(
        "shine-sweep pointer-events-none select-none absolute inset-0",
        tone === "light" && "shine-sweep-light",
      )}
    >
      {children}
    </span>
  </span>
);
