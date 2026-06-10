import type { Metadata } from "next";

import { PageHero } from "@/components/sections/page-hero";

export const metadata: Metadata = {
  title: "Privacy and GDPR",
  description:
    "Privacy and GDPR information for Veloriq real estate operating programs and consultation requests."
};

const sections = [
  {
    title: "Data we process",
    text: "We may process contact details, agency information, workflow notes, CRM fields, lead metadata, conversation transcripts, and performance data required to design and operate client response workflows."
  },
  {
    title: "Why we process it",
    text: "Data is used to respond to inquiries, deliver strategy calls, configure workflows, monitor performance, improve lead handling, and provide support for active clients."
  },
  {
    title: "GDPR principles",
    text: "Programs are designed around purpose limitation, data minimization, access control, retention discipline, auditability, and human escalation for sensitive workflows."
  },
  {
    title: "Subprocessors and integrations",
    text: "Client-approved platforms may include CRM platforms, calendar tools, messaging channels, workflow infrastructure, analytics services, and advanced model providers. Exact subprocessors are confirmed during onboarding."
  },
  {
    title: "Retention",
    text: "Consultation data is retained only as long as commercially necessary. Active client workflow data follows the retention rules agreed in the service scope and data processing terms."
  },
  {
    title: "Your rights",
    text: "You may request access, correction, deletion, restriction, objection, or export of eligible personal data by contacting partners@veloriq.ai."
  }
];

export default function PrivacyPage() {
  return (
    <>
      <PageHero
        eyebrow="Privacy/GDPR"
        title="Data handling designed for premium client trust."
        description="Veloriq builds operating programs with privacy, consent, escalation, and control considered from the beginning."
      />
      <section className="py-20">
        <div className="mx-auto grid max-w-4xl gap-5 px-4 sm:px-6 lg:px-8">
          {sections.map((section) => (
            <article key={section.title} className="rounded-lg border border-border bg-card p-6">
              <h2 className="text-xl font-semibold">{section.title}</h2>
              <p className="mt-3 text-sm leading-7 text-muted-foreground">{section.text}</p>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
