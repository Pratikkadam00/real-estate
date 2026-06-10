"use client";

import { Quote } from "lucide-react";
import { motion } from "framer-motion";

import { Reveal } from "@/components/motion/reveal";
import { Stagger, StaggerItem } from "@/components/motion/stagger";
import { testimonials } from "@/lib/data";

export function TestimonialsSection() {
  return (
    <section className="border-y border-border bg-background py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal blur className="mb-12 max-w-3xl">
          <p className="mb-3 text-sm font-semibold text-[#E5E5E5]">Testimonials</p>
          <h2 className="text-3xl font-semibold md:text-5xl">
            Trusted by principals who protect their brand as fiercely as their pipeline.
          </h2>
        </Reveal>
        <Stagger stagger={0.12} className="grid gap-5 lg:grid-cols-3">
          {testimonials.map((testimonial) => (
            <StaggerItem key={testimonial.name} className="h-full">
              <motion.figure
                className="h-full rounded-lg border border-border bg-card/80 p-6 transition-colors duration-300 hover:border-[#0057FF]/30"
                whileHover={{ y: -5 }}
              >
                <Quote className="mb-5 size-5 text-[#E5E5E5]" />
                <blockquote className="text-base leading-7 text-foreground">
                  &ldquo;{testimonial.quote}&rdquo;
                </blockquote>
                <figcaption className="mt-6 border-t border-border pt-4">
                  <p className="font-semibold">{testimonial.name}</p>
                  <p className="mt-1 text-sm text-muted-foreground">{testimonial.role}</p>
                </figcaption>
              </motion.figure>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
