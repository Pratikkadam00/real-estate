import type { Metadata } from "next";
import { BrainCircuit, ShieldCheck, Workflow, Zap } from "lucide-react";

import { ContactCta } from "@/components/sections/contact-cta";
import { PageHero } from "@/components/sections/page-hero";
import { Reveal } from "@/components/motion/reveal";

export const metadata: Metadata = {
  title: "About",
  description:
    "Veloriq is a premium revenue operations partner for modern real estate firms that need faster response, cleaner workflows, and stronger client experience."
};

const principles = [
  {
    icon: Zap,
    title: "Speed creates trust",
    text: "The first response should feel immediate, informed, and aligned with the value of the property conversation."
  },
  {
    icon: Workflow,
    title: "Operating rhythm beats reminders",
    text: "A luxury experience depends on reliable workflows, clean handoffs, and fewer manual decisions under pressure."
  },
  {
    icon: BrainCircuit,
    title: "Judgment beats scripts",
    text: "Every response, qualification rule, and escalation path should reflect the behaviours that actually move deals forward."
  },
  {
    icon: ShieldCheck,
    title: "Premium requires control",
    text: "Every flow is designed with data handling, brand tone, fail-safes, and human override paths from the start."
  }
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Veloriq"
        title="We build the operating layer for modern luxury real estate teams."
        description="Veloriq exists for agencies that know client experience and operational leverage are now the same conversation."
      />
      <section className="py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:px-8">
          <Reveal>
            <p className="text-sm font-semibold text-[#E5E5E5]">Operating thesis</p>
            <h2 className="mt-3 text-3xl font-semibold md:text-5xl">
              Real estate teams lose value in the gap between interest and action.
            </h2>
          </Reveal>
          <Reveal delay={0.08}>
            <div className="space-y-5 text-lg leading-8 text-muted-foreground">
              <p>
                Most agencies already have enough leads, enough portals, and enough software. The
                constraint is the operating layer between those platforms: who responds, when they respond,
                how they qualify, what gets logged, and how the next action happens.
              </p>
              <p>
                Veloriq turns that messy middle into a premium operating experience. We combine
                workflow design, client response logic, CRM governance, and performance optimisation
                so your team can focus on negotiation, relationship, and deal creation.
              </p>
            </div>
          </Reveal>
        </div>
      </section>
      <section className="border-y border-border bg-secondary/25 py-20">
        <div className="mx-auto grid max-w-7xl gap-5 px-4 sm:px-6 md:grid-cols-2 lg:grid-cols-4 lg:px-8">
          {principles.map((principle, index) => (
            <Reveal key={principle.title} delay={index * 0.06}>
              <div className="h-full rounded-lg border border-border bg-card p-6">
                <principle.icon className="mb-5 size-6 text-[#E5E5E5]" />
                <h3 className="text-xl font-semibold">{principle.title}</h3>
                <p className="mt-3 text-sm leading-6 text-muted-foreground">{principle.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
      <ContactCta />
    </>
  );
}
