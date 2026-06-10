"use client";

import { Quote } from "lucide-react";
import { motion } from "framer-motion";

import { Reveal } from "@/components/motion/reveal";
import { testimonials } from "@/lib/data";

export function TestimonialsSection() {
  return (
    <section className="border-y border-border bg-background py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mb-12 max-w-3xl">
          <p className="mb-3 text-sm font-semibold text-[#E5E5E5]">Testimonials</p>
          <h2 className="text-3xl font-semibold md:text-5xl">
            Principals trust operating partners that improve revenue without diluting reputation.
          </h2>
        </Reveal>
        <div className="grid gap-5 lg:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <Reveal key={testimonial.name} delay={index * 0.08}>
              <motion.figure
                className="h-full rounded-lg border border-border bg-card/80 p-6"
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
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
