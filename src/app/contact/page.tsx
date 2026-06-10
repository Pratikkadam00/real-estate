import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Mail, MessageCircle, TimerReset } from "lucide-react";

import { BookingSection } from "@/components/sections/booking-section";
import { PageHero } from "@/components/sections/page-hero";
import { Reveal } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";
import { site } from "@/lib/data";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Veloriq for real estate revenue operations, WhatsApp follow-up, appointment booking, CRM workflow optimisation, and client response improvement."
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Speak with a real estate operations strategist."
        description="Tell us where leads slow down, where admin expands, and where your client experience should feel more premium."
      />
      <section className="py-16">
        <div className="mx-auto grid max-w-7xl gap-5 px-4 sm:px-6 md:grid-cols-3 lg:px-8">
          {[
            { icon: TimerReset, title: "Response promise", text: "Qualified inquiries receive a response within one business day." },
            { icon: MessageCircle, title: "WhatsApp CTA", text: "For urgent fit checks, message the Veloriq team directly." },
            { icon: Mail, title: "Consultation desk", text: site.email }
          ].map((item, index) => (
            <Reveal key={item.title} delay={index * 0.06}>
              <div className="h-full rounded-lg border border-border bg-card p-6">
                <item.icon className="mb-5 size-6 text-[#E5E5E5]" />
                <h2 className="text-xl font-semibold">{item.title}</h2>
                <p className="mt-3 text-sm leading-6 text-muted-foreground">{item.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
      <section className="pb-10">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 sm:flex-row sm:px-6 lg:px-8">
          <Button asChild variant="premium">
            <Link href="/demo-booking">
              Book Consultation <ArrowRight />
            </Link>
          </Button>
          <Button asChild variant="secondary">
            <a href={site.whatsapp} target="_blank" rel="noreferrer">
              <MessageCircle /> WhatsApp Veloriq
            </a>
          </Button>
        </div>
      </section>
      <BookingSection />
    </>
  );
}
