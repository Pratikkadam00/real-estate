"use client";

import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2 } from "lucide-react";

import { Reveal } from "@/components/motion/reveal";
import { processSteps } from "@/lib/data";

export function ProcessSection() {
  return (
    <section className="relative overflow-hidden py-20">
      <div className="absolute inset-x-0 top-1/2 hidden h-px bg-[linear-gradient(90deg,transparent,rgba(0,87,255,0.45),rgba(0,87,255,0.35),transparent)] lg:block" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mx-auto mb-14 max-w-3xl text-center">
          <p className="mb-3 text-sm font-semibold text-[#E5E5E5]">How it works</p>
          <h2 className="text-3xl font-semibold md:text-5xl">
            A measured path from revenue audit to operational scale.
          </h2>
        </Reveal>

        <div className="grid gap-5 lg:grid-cols-3">
          {processSteps.map((step, index) => (
            <Reveal key={step.title} delay={index * 0.08}>
              <motion.div
                className="relative h-full rounded-lg border border-border bg-card p-6"
                whileHover={{ y: -5 }}
              >
                <div className="mb-6 flex items-center justify-between">
                  <span className="flex size-11 items-center justify-center rounded-md border border-white/10 bg-white/[0.035] text-lg font-semibold text-[#E5E5E5]">
                    0{index + 1}
                  </span>
                  {index < processSteps.length - 1 ? (
                    <ArrowRight className="hidden size-5 text-[#E5E5E5] lg:block" />
                  ) : (
                    <CheckCircle2 className="size-5 text-[#E5E5E5]" />
                  )}
                </div>
                <h3 className="text-xl font-semibold">{step.title}</h3>
                <p className="mt-3 text-sm leading-6 text-muted-foreground">{step.description}</p>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
