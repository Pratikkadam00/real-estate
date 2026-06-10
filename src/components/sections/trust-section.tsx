import { ShieldCheck, TimerReset, Workflow } from "lucide-react";

import { Marquee } from "@/components/motion/marquee";
import { Reveal } from "@/components/motion/reveal";
import { Stagger, StaggerItem } from "@/components/motion/stagger";
import { logos, testimonials, trustStats } from "@/lib/data";

export function TrustSection() {
  return (
    <section className="border-y border-border bg-background/80">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <Reveal blur className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="technical mb-3 text-sm font-semibold uppercase text-zinc-500">Institutional proof</p>
            <h2 className="max-w-2xl text-3xl font-semibold md:text-4xl">
              Premium brokerages measure us the way they measure agents: in revenue.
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

        <Stagger className="grid gap-4 md:grid-cols-4">
          {trustStats.map((stat) => (
            <StaggerItem key={stat.label} className="h-full">
              <div className="glass-card group h-full rounded-sm border border-white/10 p-5 transition-colors duration-300 hover:border-[#0057FF]/35">
                <p className="metric-number text-3xl font-semibold text-foreground transition-colors duration-300 group-hover:text-white">
                  {stat.value}
                </p>
                <p className="mt-2 text-sm font-medium">{stat.label}</p>
                <p className="mt-1 text-sm leading-6 text-muted-foreground">{stat.detail}</p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>

        <Reveal direction="none" className="mt-10 border-y border-white/10 py-6">
          <Marquee duration={34}>
            {logos.map((logo) => (
              <div
                key={logo}
                className="flex min-h-16 w-48 shrink-0 items-center justify-center rounded-sm border border-white/10 bg-white/[0.025] px-4 text-center text-sm font-semibold uppercase text-zinc-500 transition duration-300 hover:text-zinc-200"
              >
                {logo}
              </div>
            ))}
          </Marquee>
        </Reveal>

        <Reveal blur className="glass-card mt-10 rounded-sm border border-white/10 p-6">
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
