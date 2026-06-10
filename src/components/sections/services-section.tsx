"use client";

import {
  CalendarCheck,
  FileChartColumn,
  Globe2,
  MessagesSquare,
  Network,
  Radar,
  ArrowRight,
  TimerReset
} from "lucide-react";
import { motion } from "framer-motion";
import Link from "next/link";

import { Reveal } from "@/components/motion/reveal";
import { Stagger, StaggerItem } from "@/components/motion/stagger";
import { Button } from "@/components/ui/button";
import { services } from "@/lib/data";
import { cn } from "@/lib/utils";

const icons = [TimerReset, MessagesSquare, CalendarCheck, Network, Globe2, Radar, FileChartColumn];

export function ServicesSection({ compact = false }: { compact?: boolean }) {
  const visibleServices = compact ? services.slice(0, 6) : services;

  return (
    <section className="relative overflow-hidden py-20">
      <div className="luxury-grid absolute inset-0 opacity-35" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal blur className="mb-12 max-w-3xl">
          <p className="technical mb-3 text-sm font-semibold uppercase text-zinc-500">Private operating programs</p>
          <h2 className="text-3xl font-semibold md:text-5xl">
            Revenue modules for the moments where deal flow leaks.
          </h2>
          <p className="mt-5 text-lg leading-8 text-muted-foreground">
            Every module exists because somewhere a serious buyer went cold, a viewing slipped,
            or a vendor lost confidence. We engineer those moments out of your pipeline &mdash;
            and put a number on each one we close.
          </p>
        </Reveal>

        <Stagger stagger={0.07} className="grid auto-rows-[minmax(220px,auto)] gap-4 md:grid-cols-4">
          {visibleServices.map((service, index) => {
            const Icon = icons[index];
            const spanClass =
              service.size === "large"
                ? "md:col-span-2 md:row-span-2"
                : service.size === "medium"
                  ? "md:col-span-2"
                  : "md:col-span-1";

            return (
              <StaggerItem key={service.title} className={cn("h-full", spanClass)}>
                <motion.article
                  className="group glass-card flex h-full flex-col justify-between overflow-hidden rounded-sm border border-white/10 p-6 transition-colors duration-300 hover:border-[#0057FF]/30"
                  whileHover={{ y: -6 }}
                  transition={{ duration: 0.25 }}
                >
                  <div>
                    <div className="mb-6 flex size-11 items-center justify-center rounded-sm border border-white/10 bg-white/[0.035] text-[#E5E5E5] transition-all duration-300 group-hover:border-[#0057FF]/40 group-hover:bg-[#0057FF]/10 group-hover:text-white">
                      <Icon className="size-5 transition-transform duration-300 group-hover:scale-110" />
                    </div>
                    <h3 className={cn("font-semibold", service.size === "large" ? "text-3xl md:text-4xl" : "text-xl")}>
                      {service.title}
                    </h3>
                    <p className={cn("mt-4 text-sm leading-6 text-muted-foreground", service.size === "large" && "md:text-base md:leading-7")}>
                      {service.description}
                    </p>
                  </div>
                  <div className="mt-6 grid gap-2 text-sm">
                    <div className="rounded-sm border border-white/10 bg-white/[0.035] px-3 py-2 text-[#E5E5E5]">
                      {service.outcome}
                    </div>
                    <div className="technical rounded-sm border border-[#0057FF]/30 bg-[#0057FF]/10 px-3 py-2 text-[#E5E5E5]">
                      {service.metric}
                    </div>
                  </div>
                </motion.article>
              </StaggerItem>
            );
          })}
        </Stagger>

        {compact ? (
          <Reveal className="mt-10">
            <Button asChild variant="secondary">
              <Link href="/services">
                Explore all services <ArrowRight />
              </Link>
            </Button>
          </Reveal>
        ) : null}
      </div>
    </section>
  );
}
