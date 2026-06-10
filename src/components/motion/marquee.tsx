import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

export function Marquee({
  children,
  className,
  duration = 32
}: {
  children: ReactNode;
  className?: string;
  duration?: number;
}) {
  return (
    <div className={cn("marquee relative overflow-hidden", className)}>
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-[linear-gradient(90deg,#050505,transparent)] sm:w-28" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-[linear-gradient(270deg,#050505,transparent)] sm:w-28" />
      <div className="marquee-track flex w-max" style={{ animationDuration: `${duration}s` }}>
        <div className="flex items-center gap-3 pr-3">{children}</div>
        <div className="flex items-center gap-3 pr-3" aria-hidden="true">
          {children}
        </div>
      </div>
    </div>
  );
}
