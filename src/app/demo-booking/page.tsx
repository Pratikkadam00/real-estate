import type { Metadata } from "next";

import { BookingSection } from "@/components/sections/booking-section";
import { PageHero } from "@/components/sections/page-hero";

export const metadata: Metadata = {
  title: "Book a Demo",
  description:
    "Book a private strategy call with Veloriq to audit your real estate lead response, WhatsApp follow-up, CRM workflow, and appointment booking process."
};

export default function DemoBookingPage() {
  return (
    <>
      <PageHero
        eyebrow="Demo Booking"
        title="Book a private revenue operations strategy call."
        description="Share your agency size, lead volume, CRM stack, and biggest operational bottleneck. We will map the fastest route to a premium deal-flow operating layer."
      />
      <BookingSection />
    </>
  );
}
