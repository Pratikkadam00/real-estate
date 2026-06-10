"use client";

import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2 } from "lucide-react";

import { Reveal } from "@/components/motion/reveal";
import { Stagger, StaggerItem } from "@/components/motion/stagger";
import { processSteps } from "@/lib/data";

export function ProcessSection() {
  return (
    <section className="relative overflow-hidden py-20">
      <motion.div
        className="absolute inset-x-0 top-1/2 hidden h-px origin-left bg-[linear-gradient(90deg,transparent,rgba(0,87,255,0.45),rgba(0,87,255,0.35),transparent)] lg:block"
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, margin: "0px 0px -120px 0px" }}
        transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
      />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal blur className="mx-auto mb-14 max-w-3xl text-center">
          <p className="mb-3 text-sm font-semibold text-[#E5E5E5]">How it works</p>
          <h2 className="text-3xl font-semibold md:text-5xl">
            From revenue audit to operating advantage in 30 days.
          </h2>
          <p className="mt-5 text-lg leading-8 text-muted-foreground">
            No platform migration. No agent retraining. We build around the way your team already sells.
          </p>
        </Reveal>

        <Stagger stagger={0.14} className="grid gap-5 lg:grid-cols-3">
          {processSteps.map((step, index) => (
            <StaggerItem key={step.title} className="h-full">
              <motion.div
                className="relative h-full rounded-lg border border-border bg-card p-6 transition-colors duration-300 hover:border-[#0057FF]/30"
                whileHover={{ y: -5 }}
              >
                <div className="mb-6 flex items-center justify-between">
                  <span className="metric-number flex size-11 items-center justify-center rounded-md border border-white/10 bg-white/[0.035] text-lg font-semibold text-[#E5E5E5]">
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
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
