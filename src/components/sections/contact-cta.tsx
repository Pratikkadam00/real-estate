import Link from "next/link";
import { ArrowRight, MessageCircle } from "lucide-react";

import { Reveal } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";
import { site } from "@/lib/data";

export function ContactCta() {
  return (
    <section className="relative overflow-hidden py-20">
      <div className="luxury-grid absolute inset-0 opacity-35" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal blur>
          <div className="glass-card rounded-sm border border-white/10 bg-[linear-gradient(135deg,rgba(255,255,255,0.055),rgba(0,87,255,0.08),rgba(255,255,255,0.02))] p-8 md:p-12">
            <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
              <div>
                <p className="mb-3 text-sm font-semibold text-[#E5E5E5]">The cost of waiting is measurable</p>
                <h2 className="text-3xl font-semibold md:text-5xl">
                  Every week of slow response leaks five figures. Recovering it starts with one call.
                </h2>
                <p className="mt-5 max-w-3xl text-lg leading-8 text-muted-foreground">
                  Book a private strategy call. We will map where your pipeline leaks, what it costs you
                  each month, and the fastest gains to deploy first &mdash; before you commit to anything.
                </p>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
                <Button asChild size="lg" variant="premium">
                  <Link href="/demo-booking">
                    Inquire for Partnership <ArrowRight />
                  </Link>
                </Button>
                <Button asChild size="lg" variant="secondary">
                  <a href={site.whatsapp} target="_blank" rel="noreferrer">
                    <MessageCircle /> WhatsApp Us
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
