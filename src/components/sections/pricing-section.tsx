"use client";

import Link from "next/link";
import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Check, ChevronDown, ShieldCheck, Sparkles, TrendingUp } from "lucide-react";

import { AnimatedCounter } from "@/components/motion/animated-counter";
import { Reveal } from "@/components/motion/reveal";
import { Accordion } from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { comparisonRows, faqs, pricingTiers, roiStats } from "@/lib/data";
import { cn } from "@/lib/utils";

export function PricingSection() {
  const [comparisonOpen, setComparisonOpen] = useState(false);

  return (
    <section id="pricing" className="relative overflow-hidden bg-background py-24">
      <div className="luxury-grid absolute inset-0 opacity-35" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mx-auto mb-12 max-w-3xl text-center">
          <Badge className="mb-5 border-white/10 bg-white/[0.035] text-[#E5E5E5]">
            <Sparkles className="mr-2 size-3.5" /> Revenue infrastructure, not software seats
          </Badge>
          <h2 className="text-3xl font-semibold md:text-5xl">
            Revenue Infrastructure Designed for Modern Real Estate Teams
          </h2>
          <p className="mt-5 text-lg leading-8 text-muted-foreground">
            From instant lead response to full luxury deal-flow operations, choose the operating layer that
            matches your growth stage.
          </p>
        </Reveal>

        <div className="mb-12 grid gap-4 md:grid-cols-4">
          {roiStats.map((stat, index) => (
            <Reveal key={stat.label} delay={index * 0.05}>
              <div className="glass-card rounded-sm border border-white/10 p-5 text-center">
                <p className="metric-number text-3xl font-semibold text-gradient">
                  <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                </p>
                <p className="mt-2 text-sm text-muted-foreground">{stat.label}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal className="mb-10 grid gap-4 rounded-sm border border-white/10 bg-white/[0.035] p-5 backdrop-blur-xl md:grid-cols-[1fr_auto] md:items-center">
          <div>
            <p className="technical text-sm font-semibold uppercase text-zinc-500">Cost of inaction</p>
            <p className="mt-2 text-sm leading-6 text-muted-foreground">
              If a single recovered buyer or vendor instruction closes, the program can pay for
              months of operating leverage. The real cost is usually hidden in late replies, stale follow-up,
              inconsistent CRM data, and viewings that never get booked.
            </p>
          </div>
          <div className="rounded-sm border border-white/10 bg-[#050505]/80 p-4 text-sm">
            <p className="text-muted-foreground">Example upside</p>
            <p className="mt-1 text-2xl font-semibold">$18k-$75k+</p>
            <p className="mt-1 text-xs text-muted-foreground">potential commission from one recovered deal</p>
          </div>
        </Reveal>

        <div className="grid gap-5 lg:grid-cols-3">
          {pricingTiers.map((tier, index) => (
            <Reveal key={tier.name} delay={index * 0.05}>
              <motion.article
                className={cn(
                  "relative h-full rounded-sm border bg-card p-6 transition",
                  tier.featured
                    ? "glow-border border-[#0057FF]/45 shadow-[0_0_70px_rgba(0,87,255,0.16)]"
                    : "border-white/10"
                )}
                whileHover={{ y: -8 }}
                transition={{ duration: 0.25 }}
              >
                {tier.badge ? (
                  <div className="mb-5 flex flex-wrap gap-2">
                    <Badge className="border-[#0057FF]/35 bg-[#0057FF]/10 text-[#E5E5E5]">{tier.badge}</Badge>
                    <Badge className="border-white/10 bg-white/[0.035] text-[#E5E5E5]">
                      {tier.secondaryBadge}
                    </Badge>
                    <Badge className="border-white/10 bg-white/[0.035] text-[#E5E5E5]">Recommended</Badge>
                  </div>
                ) : (
                  <div className="mb-5 h-7" />
                )}

                <p className="technical text-xs uppercase text-zinc-500">{tier.position}</p>
                <h3 className="mt-2 text-2xl font-semibold">{tier.name}</h3>
                <p className="mt-3 min-h-16 text-sm leading-6 text-muted-foreground">{tier.target}</p>

                <div className="my-6 border-y border-white/10 py-5">
                  <p className="metric-number text-3xl font-semibold">{tier.setup}</p>
                  <p className="mt-2 text-lg text-muted-foreground">{tier.monthly}</p>
                  <p className="mt-3 text-xs text-[#E5E5E5]">
                    {tier.roiMicrocopy}
                  </p>
                </div>

                <div className="mb-5 rounded-sm border border-[#0057FF]/25 bg-[#0057FF]/10 p-3">
                  <p className="technical text-[10px] uppercase text-zinc-500">Cost of Inaction</p>
                  <p className="mt-1 text-sm text-[#E5E5E5]">{tier.costOfInaction}</p>
                </div>

                <div className="space-y-2">
                  {tier.benefits.map((benefit) => (
                    <p key={benefit} className="rounded-sm border border-white/10 bg-white/[0.035] px-3 py-2 text-sm">
                      {benefit}
                    </p>
                  ))}
                </div>

                <Button asChild className="mt-6 w-full" variant={tier.featured ? "premium" : "default"}>
                  <Link href={tier.href}>
                    {tier.cta} <ArrowRight />
                  </Link>
                </Button>

                <ul className="mt-6 space-y-3">
                  {tier.features.map((feature, featureIndex) => (
                    <motion.li
                      key={feature}
                      className="flex gap-3 text-sm leading-6 text-muted-foreground"
                      initial={{ opacity: 0, x: -8 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: featureIndex * 0.05 }}
                    >
                      <Check className="mt-0.5 size-4 shrink-0 text-[#E5E5E5]" />
                      <span>{feature}</span>
                    </motion.li>
                  ))}
                </ul>
              </motion.article>
            </Reveal>
          ))}
        </div>

        <Reveal className="glass-card mt-10 rounded-sm border border-white/10">
          <button
            type="button"
            onClick={() => setComparisonOpen((value) => !value)}
            className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
            aria-expanded={comparisonOpen}
          >
            <span>
              <span className="block text-sm font-semibold">Expandable feature comparison</span>
              <span className="mt-1 block text-sm text-muted-foreground">
                Compare monthly operating value across each partnership tier.
              </span>
            </span>
            <ChevronDown className={cn("size-5 text-[#E5E5E5] transition", comparisonOpen && "rotate-180")} />
          </button>
          <div className={cn("grid transition-all duration-300", comparisonOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]")}>
            <div className="overflow-hidden">
              <div className="overflow-x-auto border-t border-white/10">
                <table className="w-full min-w-[720px] text-sm">
                  <thead className="bg-secondary/60 text-left">
                    <tr>
                      <th className="px-5 py-3 font-semibold">Capability</th>
                      <th className="px-5 py-3 font-semibold">Starter</th>
                      <th className="px-5 py-3 font-semibold">Full Deal-Flow</th>
                      <th className="px-5 py-3 font-semibold">White-Glove</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    {comparisonRows.map((row) => (
                      <tr key={row[0]}>
                        {row.map((cell, cellIndex) => (
                          <td key={`${row[0]}-${cellIndex}`} className="px-5 py-3 text-muted-foreground">
                            {cell}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </Reveal>

        <div className="mt-10 grid gap-5 lg:grid-cols-[0.8fr_1.2fr]">
          <Reveal>
            <div className="glass-card h-full rounded-sm border border-white/10 p-6">
              <ShieldCheck className="mb-5 size-6 text-[#E5E5E5]" />
              <h3 className="text-2xl font-semibold">30-day performance guarantee</h3>
              <p className="mt-4 text-sm leading-6 text-muted-foreground">
                We define launch KPIs, monitor performance, and keep optimizing until the core activation
                benchmarks are met. Your agency gets a revenue operating layer, not a pile of disconnected tools.
              </p>
              <div className="mt-5 flex items-center gap-3 rounded-sm border border-white/10 bg-white/[0.035] px-3 py-2 text-sm text-muted-foreground">
                <TrendingUp className="size-4 text-[#0057FF]" />
                ROI is judged by recovered leads, speed, booked viewings, and hours returned.
              </div>
            </div>
          </Reveal>
          <Reveal delay={0.08}>
            <Accordion items={faqs} className="bg-card/80" />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
