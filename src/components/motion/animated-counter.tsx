"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useInView, useReducedMotion } from "framer-motion";

export function AnimatedCounter({
  value,
  suffix = "",
  duration = 1200,
  startOnMount = false
}: {
  value: number;
  suffix?: string;
  duration?: number;
  startOnMount?: boolean;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const prefersReducedMotion = useReducedMotion();
  const [count, setCount] = useState(0);
  const shouldStart = startOnMount || inView;

  useEffect(() => {
    if (!shouldStart) return;
    if (prefersReducedMotion || duration <= 0) return;

    const start = performance.now();
    let frameId = 0;
    const frame = (time: number) => {
      const progress = Math.min((time - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Number.isInteger(value) ? Math.round(value * eased) : Number((value * eased).toFixed(1)));

      if (progress < 1) frameId = requestAnimationFrame(frame);
    };

    frameId = requestAnimationFrame(frame);

    return () => cancelAnimationFrame(frameId);
  }, [duration, prefersReducedMotion, shouldStart, value]);

  const formatter = useMemo(
    () =>
      new Intl.NumberFormat("en-US", {
        maximumFractionDigits: Number.isInteger(value) ? 0 : 1,
        minimumFractionDigits: Number.isInteger(value) ? 0 : 1
      }),
    [value]
  );

  const displayCount = shouldStart && (prefersReducedMotion || duration <= 0) ? value : count;

  return (
    <span ref={ref}>
      {formatter.format(displayCount)}
      {suffix}
    </span>
  );
}
