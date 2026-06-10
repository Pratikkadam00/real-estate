import dynamic from "next/dynamic";

import { BookingSection } from "@/components/sections/booking-section";
import { CaseStudiesSection } from "@/components/sections/case-studies-section";
import { ContactCta } from "@/components/sections/contact-cta";
import { HeroSection } from "@/components/sections/hero-section";
import { ProcessSection } from "@/components/sections/process-section";
import { SectionSkeleton } from "@/components/sections/section-skeleton";
import { ServicesSection } from "@/components/sections/services-section";
import { TestimonialsSection } from "@/components/sections/testimonials-section";
import { TrustSection } from "@/components/sections/trust-section";

const PricingSection = dynamic(
  () => import("@/components/sections/pricing-section").then((mod) => mod.PricingSection),
  { loading: () => <SectionSkeleton /> }
);

const InsightsSection = dynamic(() => import("@/components/sections/insights-section"), {
  loading: () => <SectionSkeleton />
});

export default function Home() {
  return (
    <>
      <HeroSection />
      <TrustSection />
      <ServicesSection compact />
      <CaseStudiesSection compact />
      <ProcessSection />
      <TestimonialsSection />
      <PricingSection />
      <BookingSection compact />
      <InsightsSection compact />
      <ContactCta />
    </>
  );
}
