import type { Metadata } from "next";

import { CaseStudiesSection } from "@/components/sections/case-studies-section";
import { ContactCta } from "@/components/sections/contact-cta";
import { PageHero } from "@/components/sections/page-hero";
import { TestimonialsSection } from "@/components/sections/testimonials-section";

export const metadata: Metadata = {
  title: "Case Studies",
  description:
    "Premium real estate operations case studies showing faster response speed, more booked viewings, reduced admin hours, and improved lead conversion."
};

export default function CaseStudiesPage() {
  return (
    <>
      <PageHero
        eyebrow="Case Studies"
        title="Evidence that better operations can recover revenue without cheapening the client experience."
        description="Explore realistic deployment outcomes across luxury brokerages, high-growth agencies, and principal-led real estate teams."
      />
      <CaseStudiesSection />
      <TestimonialsSection />
      <ContactCta />
    </>
  );
}
