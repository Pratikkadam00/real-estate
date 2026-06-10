import type { Metadata } from "next";

import InsightsSection from "@/components/sections/insights-section";
import { PageHero } from "@/components/sections/page-hero";

export const metadata: Metadata = {
  title: "Insights",
  description:
    "Insights on real estate revenue operations, WhatsApp follow-up, lead qualification, CRM workflow optimisation, and luxury client response."
};

export default function InsightsPage() {
  return (
    <>
      <PageHero
        eyebrow="Blog/Insights"
        title="Strategic thinking for high-performing real estate operators."
        description="Concise field notes on speed-to-lead, operating leverage, luxury client experience, and the infrastructure modern agencies need."
      />
      <InsightsSection />
    </>
  );
}
