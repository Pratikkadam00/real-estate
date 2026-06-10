import * as React from "react";

import { cn } from "@/lib/utils";

export function Badge({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "inline-flex items-center rounded-sm border border-white/10 bg-white/[0.035] px-3 py-1 text-xs font-medium text-muted-foreground backdrop-blur-xl",
        className
      )}
      {...props}
    />
  );
}
