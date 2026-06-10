"use client";

import { ArrowRight, Quote, TrendingUp } from "lucide-react";
import { motion } from "framer-motion";
import Link from "next/link";

import { Reveal } from "@/components/motion/reveal";
import { Stagger, StaggerItem } from "@/components/motion/stagger";
import { Button } from "@/components/ui/button";
import { caseStudies } from "@/lib/data";

export function CaseStudiesSection({ compact = false }: { compact?: boolean }) {
  const cases = compact ? caseStudies.slice(0, 2) : caseStudies;

  return (
    <section className="bg-secondary/25 py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mb-12 grid gap-6 lg:grid-cols-[1fr_280px] lg:items-end">
          <div className="max-w-3xl">
            <p className="technical mb-3 text-sm font-semibold uppercase text-zinc-500">Case studies</p>
            <h2 className="text-3xl font-semibold md:text-5xl">
              Real estate teams do not need more tools. They need measurable leverage.
            </h2>
          </div>
          {compact ? (
            <div className="glass-card rounded-sm border border-white/10 p-3 lg:justify-self-end">
              <Button asChild variant="secondary" className="w-full whitespace-normal text-center sm:whitespace-nowrap">
                <Link href="/case-studies">
                  View Case Study Archive <ArrowRight />
                </Link>
              </Button>
            </div>
          ) : null}
        </Reveal>

        <Stagger className="grid gap-5 lg:grid-cols-3">
          {cases.map((study) => (
            <StaggerItem key={study.client} className="h-full">
              <motion.article
                className="glass-card h-full rounded-sm border border-white/10 p-6 transition-colors duration-300 hover:border-[#0057FF]/30"
                whileHover={{ y: -6 }}
                transition={{ duration: 0.25 }}
              >
                <div className="mb-6 flex items-start justify-between gap-4">
                  <div>
                    <p className="text-sm font-semibold text-[#E5E5E5]">{study.client}</p>
                    <p className="mt-1 text-xs text-muted-foreground">{study.type}</p>
                  </div>
                  <TrendingUp className="size-5 text-[#E5E5E5]" />
                </div>
                <h3 className="text-xl font-semibold leading-7">{study.headline}</h3>

                <div className="mt-6 space-y-4">
                  {study.metrics.map((metric) => {
                    const afterNumber = Number.parseFloat(metric.after.replace(/[^0-9.]/g, ""));
                    const beforeNumber = Number.parseFloat(metric.before.replace(/[^0-9.]/g, ""));
                    const width = Number.isFinite(afterNumber) && Number.isFinite(beforeNumber)
                      ? Math.min(100, Math.max(36, (afterNumber / Math.max(afterNumber, beforeNumber)) * 100))
                      : 82;

                    return (
                      <div key={metric.label}>
                        <div className="mb-2 flex items-center justify-between text-xs text-muted-foreground">
                          <span>{metric.label}</span>
                          <span>{metric.before} -&gt; {metric.after}</span>
                        </div>
                        <div className="h-2 overflow-hidden rounded-sm bg-secondary">
                          <motion.div
                            className="h-full rounded-sm bg-[#0057FF]"
                            initial={{ width: 0 }}
                            whileInView={{ width: `${width}%` }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.9, ease: "easeOut" }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>

                <blockquote className="mt-6 border-t border-border pt-5 text-sm leading-6 text-muted-foreground">
                  <Quote className="mb-3 size-4 text-[#E5E5E5]" />
                  &ldquo;{study.quote}&rdquo;
                </blockquote>
              </motion.article>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
