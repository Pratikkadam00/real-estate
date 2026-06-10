import * as React from "react";

import { cn } from "@/lib/utils";

export function Skeleton({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn("animate-pulse rounded-sm border border-white/10 bg-white/[0.045] backdrop-blur-xl", className)}
      {...props}
    />
  );
}
