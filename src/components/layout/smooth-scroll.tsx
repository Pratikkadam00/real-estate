"use client";

import type Lenis from "lenis";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

export function SmoothScroll({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let cancelled = false;
    let frame = 0;
    let lenis: Lenis | null = null;

    const startSmoothScroll = async () => {
      const { default: LenisConstructor } = await import("lenis");
      if (cancelled) return;

      lenis = new LenisConstructor({
        duration: 1.18,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        wheelMultiplier: 0.9,
        touchMultiplier: 1.15,
        smoothWheel: true
      });
      lenisRef.current = lenis;

      const raf = (time: number) => {
        lenis?.raf(time);
        frame = requestAnimationFrame(raf);
      };

      frame = requestAnimationFrame(raf);
    };

    void startSmoothScroll();

    return () => {
      cancelled = true;
      cancelAnimationFrame(frame);
      lenisRef.current = null;
      lenis?.destroy();
    };
  }, []);

  useEffect(() => {
    window.history.scrollRestoration = "manual";
    window.requestAnimationFrame(() => {
      lenisRef.current?.scrollTo(0, { immediate: true });
      window.scrollTo({ top: 0, left: 0, behavior: "auto" });
    });
  }, [pathname]);

  return children;
}
