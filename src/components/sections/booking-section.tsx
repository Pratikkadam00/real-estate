"use client";

import { type FormEvent, useState } from "react";
import { CalendarDays, CheckCircle2, Clock, Send } from "lucide-react";
import { toast } from "sonner";

import { Reveal } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";

const slots = ["Tue 10:30", "Wed 14:00", "Thu 09:15", "Fri 16:30"];
const FORM_TIMEOUT_MS = 10_000;

export function BookingSection({ compact = false }: { compact?: boolean }) {
  const [status, setStatus] = useState<"idle" | "sending">("idle");

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatus("sending");

    const form = event.currentTarget;
    const formData = new FormData(form);
    const payload = Object.fromEntries(formData.entries());
    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), FORM_TIMEOUT_MS);

    try {
      const response = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
        signal: controller.signal
      });

      if (!response.ok) throw new Error("Lead submission failed");
      form.reset();
      toast.success("Message sent", {
        description: "Your access request was received. Veloriq will respond with the next step."
      });
    } catch {
      toast.error("Message not sent", {
        description: "Please try again, or contact Veloriq directly on WhatsApp."
      });
    } finally {
      window.clearTimeout(timeout);
      setStatus("idle");
    }
  };

  return (
    <section className="relative overflow-hidden bg-secondary/25 py-20">
      <div className="luxury-grid absolute inset-0 opacity-35" />
      <div className="relative mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:px-8">
        <Reveal>
          <div className="sticky top-24">
            <p className="technical mb-3 text-sm font-semibold uppercase text-zinc-500">Private access request</p>
            <h2 className="text-3xl font-semibold md:text-5xl">
              Find the fastest path to recovering leads and reducing admin load.
            </h2>
            <p className="mt-5 text-lg leading-8 text-muted-foreground">
              We will map your lead sources, WhatsApp process, CRM handoffs, appointment flow, and
              highest-value operational bottlenecks.
            </p>
            <div className="mt-8 grid gap-3 text-sm">
              {[
                "Lead leakage and response audit",
                "Operating roadmap by revenue impact",
                "CRM and WhatsApp integration fit",
                "Rollout plan for your agency size"
              ].map((item) => (
                <div key={item} className="flex items-center gap-3 rounded-sm border border-white/10 bg-card/80 px-3 py-3">
                  <CheckCircle2 className="size-4 text-[#E5E5E5]" />
                  {item}
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <div className="grid gap-5">
            <form className="rounded-sm border border-white/10 bg-card p-5 md:p-6" onSubmit={handleSubmit}>
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="name">Full name</Label>
                  <Input id="name" name="name" placeholder="Sofia Lang" autoComplete="name" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Work email</Label>
                  <Input id="email" name="email" type="email" placeholder="sofia@agency.com" autoComplete="email" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone">Phone or WhatsApp</Label>
                  <Input id="phone" name="phone" placeholder="+1 646 555 0198" autoComplete="tel" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="agency-size">Agency size</Label>
                  <Select id="agency-size" name="agency-size" defaultValue="">
                    <option value="" disabled>Select team size</option>
                    <option>1-5 agents</option>
                    <option>6-20 agents</option>
                    <option>21-75 agents</option>
                    <option>75+ agents</option>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="lead-volume">Monthly lead volume</Label>
                  <Select id="lead-volume" name="lead-volume" defaultValue="">
                    <option value="" disabled>Select volume</option>
                    <option>Under 100</option>
                    <option>100-500</option>
                    <option>500-2,000</option>
                    <option>2,000+</option>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="crm">Current CRM</Label>
                  <Input id="crm" name="crm" placeholder="HubSpot, Reapit, Salesforce..." />
                </div>
                <div className="space-y-2 md:col-span-2">
                  <Label htmlFor="pain">Biggest operational bottleneck</Label>
                  <Textarea
                    id="pain"
                    name="pain"
                    placeholder="Late lead response, missed WhatsApp follow-up, messy CRM, vendor reporting..."
                  />
                </div>
              </div>
              <label className="mt-5 flex gap-3 text-sm leading-6 text-muted-foreground">
                <input name="consent" value="true" type="checkbox" className="mt-1 size-4 rounded-sm border-border bg-background" required />
                I agree to be contacted about Veloriq services and understand my data will be handled according to the Privacy/GDPR policy.
              </label>
              <Button
                className="mt-6 w-full"
                size="lg"
                variant="premium"
                type="submit"
                disabled={status === "sending"}
                aria-busy={status === "sending"}
              >
                {status === "sending" ? "Sending..." : "Request Partnership Access"} <Send />
              </Button>
            </form>

            {!compact ? (
              <div className="rounded-sm border border-white/10 bg-card p-5">
                <div className="mb-4 flex items-center gap-3">
                  <CalendarDays className="size-5 text-[#E5E5E5]" />
                  <div>
                    <p className="font-semibold">Calendar integration preview</p>
                    <p className="text-sm text-muted-foreground">Priority slots for qualified agency operators</p>
                  </div>
                </div>
                <div className="grid gap-3 sm:grid-cols-4">
                  {slots.map((slot) => (
                    <button
                      key={slot}
                      type="button"
                      onClick={() =>
                        toast("Priority slot requested", {
                          description: `${slot} is on hold. Complete the access request and the desk will confirm by email.`
                        })
                      }
                      className="rounded-sm border border-white/10 bg-secondary/55 px-3 py-3 text-sm transition hover:border-[#0057FF]/40 hover:text-[#E5E5E5]"
                    >
                      <Clock className="mx-auto mb-2 size-4" />
                      {slot}
                    </button>
                  ))}
                </div>
              </div>
            ) : null}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
