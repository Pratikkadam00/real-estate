import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { Reveal } from "@/components/motion/reveal";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { insights } from "@/lib/data";

export default function InsightsSection({ compact = false }: { compact?: boolean }) {
  const posts = compact ? insights.slice(0, 3) : insights;

  return (
    <section className="py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mb-12 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div className="max-w-3xl">
            <p className="mb-3 text-sm font-semibold text-[#E5E5E5]">Insights</p>
            <h2 className="text-3xl font-semibold md:text-5xl">
              Field notes on client response, operating leverage, and real estate deal flow.
            </h2>
          </div>
          {compact ? (
            <Button asChild variant="secondary">
              <Link href="/insights">
                Read insights <ArrowRight />
              </Link>
            </Button>
          ) : null}
        </Reveal>

        <div className="grid gap-5 md:grid-cols-3">
          {posts.map((post, index) => (
            <Reveal key={post.slug} delay={index * 0.08}>
              <Link
                href={`/insights/${post.slug}`}
                className="group block h-full rounded-lg border border-border bg-card p-6 transition hover:-translate-y-1 hover:border-white/10"
              >
                <Badge className="mb-5">{post.category}</Badge>
                <h3 className="text-xl font-semibold leading-7 transition group-hover:text-[#E5E5E5]">
                  {post.title}
                </h3>
                <p className="mt-4 text-sm leading-6 text-muted-foreground">{post.excerpt}</p>
                <div className="mt-6 flex items-center justify-between text-xs text-muted-foreground">
                  <span>{post.date}</span>
                  <span>{post.readTime}</span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
