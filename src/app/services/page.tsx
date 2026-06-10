import type { Metadata } from "next";

import { ContactCta } from "@/components/sections/contact-cta";
import { PageHero } from "@/components/sections/page-hero";
import { PricingSection } from "@/components/sections/pricing-section";
import { ProcessSection } from "@/components/sections/process-section";
import { ServicesSection } from "@/components/sections/services-section";

export const metadata: Metadata = {
  title: "Real Estate Revenue Operations Services",
  description:
    "Lead response improvement, WhatsApp follow-up, appointment booking, CRM workflow optimisation, multilingual buyer response, and off-market opportunity workflows for real estate teams."
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title="Luxury real estate operating programs built around revenue, speed, and client experience."
        description="Veloriq designs the operating layer that keeps your agency responsive, organised, and commercially sharp from first inquiry to vendor report."
      />
      <ServicesSection />
      <ProcessSection />
      <PricingSection />
      <ContactCta />
    </>
  );
}
