import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * Renders its children as normal, then lays an identical copy on top whose
 * only visible pixels are a moving highlight. The copy spans the full line,
 * so the shine crosses every word in one continuous sweep while the
 * original colours underneath stay intact.
 */
export const ShineText = ({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) => (
  <span className={cn("relative inline-block", className)}>
    {children}
    <span
      aria-hidden="true"
      className="text-shine pointer-events-none select-none absolute inset-0"
    >
      {children}
    </span>
  </span>
);
