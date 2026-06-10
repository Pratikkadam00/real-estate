import { ShieldCheck, TimerReset, Workflow } from "lucide-react";

import { Reveal } from "@/components/motion/reveal";
import { logos, testimonials, trustStats } from "@/lib/data";

export function TrustSection() {
  return (
    <section className="border-y border-border bg-background/80">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <Reveal className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="technical mb-3 text-sm font-semibold uppercase text-zinc-500">Institutional proof</p>
            <h2 className="max-w-2xl text-3xl font-semibold md:text-4xl">
              Institutional Partners & Private Brokerages.
            </h2>
          </div>
          <div className="grid gap-2 text-sm text-muted-foreground sm:grid-cols-3">
            <span className="inline-flex items-center gap-2 rounded-sm border border-white/10 px-3 py-2">
              <ShieldCheck className="size-4 text-[#E5E5E5]" /> GDPR-aware
            </span>
            <span className="inline-flex items-center gap-2 rounded-sm border border-white/10 px-3 py-2">
              <Workflow className="size-4 text-[#E5E5E5]" /> CRM-native
            </span>
            <span className="inline-flex items-center gap-2 rounded-sm border border-[#0057FF]/30 px-3 py-2">
              <TimerReset className="size-4 text-[#0057FF]" /> Same-minute response
            </span>
          </div>
        </Reveal>

        <div className="grid gap-4 md:grid-cols-4">
          {trustStats.map((stat, index) => (
            <Reveal key={stat.label} delay={index * 0.05}>
              <div className="glass-card h-full rounded-sm border border-white/10 p-5">
                <p className="metric-number text-3xl font-semibold text-foreground">{stat.value}</p>
                <p className="mt-2 text-sm font-medium">{stat.label}</p>
                <p className="mt-1 text-sm leading-6 text-muted-foreground">{stat.detail}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="mt-10 grid gap-3 border-y border-white/10 py-6 sm:grid-cols-2 lg:grid-cols-6">
          {logos.map((logo) => (
            <div key={logo} className="flex min-h-16 items-center justify-center rounded-sm border border-white/10 bg-white/[0.025] px-4 text-center text-sm font-semibold uppercase text-zinc-500 grayscale opacity-50 transition duration-300 hover:opacity-100">
              {logo}
            </div>
          ))}
        </div>

        <Reveal className="glass-card mt-10 rounded-sm border border-white/10 p-6">
          <blockquote className="text-lg leading-8 text-foreground">
            &ldquo;{testimonials[0].quote}&rdquo;
          </blockquote>
          <p className="mt-4 text-sm text-muted-foreground">
            {testimonials[0].name}, {testimonials[0].role}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
