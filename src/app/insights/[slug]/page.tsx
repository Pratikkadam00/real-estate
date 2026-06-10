import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { insights } from "@/lib/data";

type Params = Promise<{ slug: string }>;

export function generateStaticParams() {
  return insights.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { slug } = await params;
  const post = insights.find((item) => item.slug === slug);

  if (!post) return {};

  return {
    title: post.title,
    description: post.excerpt
  };
}

export default async function InsightPostPage({ params }: { params: Params }) {
  const { slug } = await params;
  const post = insights.find((item) => item.slug === slug);

  if (!post) notFound();

  return (
    <article className="mx-auto max-w-4xl px-4 pb-20 pt-32 sm:px-6 lg:px-8">
      <Button asChild variant="secondary" size="sm">
        <Link href="/insights">
          <ArrowLeft /> Back to insights
        </Link>
      </Button>
      <div className="mt-8">
        <Badge>{post.category}</Badge>
        <h1 className="mt-5 text-4xl font-semibold md:text-6xl">{post.title}</h1>
        <p className="mt-5 text-lg leading-8 text-muted-foreground">{post.excerpt}</p>
        <div className="mt-6 flex gap-3 text-sm text-muted-foreground">
          <span>{post.date}</span>
          <span>{post.readTime}</span>
        </div>
      </div>

      <div className="mt-12 max-w-none">
        <h2 className="text-2xl font-semibold text-foreground">The commercial shift</h2>
        <p className="mt-4 leading-8 text-muted-foreground">
          Real estate operations become most valuable when they improve the moments that create trust:
          first response, qualification, appointment selection, follow-up, reporting, and escalation.
          The experience should feel fast to buyers, clear to agents, and controlled for principals.
        </p>
        <h2 className="mt-10 text-2xl font-semibold text-foreground">What premium teams improve first</h2>
        <p className="mt-4 leading-8 text-muted-foreground">
          The highest-return workflows are usually lead qualification, WhatsApp recovery, viewing reminders,
          CRM hygiene, post-viewing follow-up, and vendor reporting. These reduce admin drag while protecting
          the client experience that luxury agencies rely on.
        </p>
        <h2 className="mt-10 text-2xl font-semibold text-foreground">The operating principle</h2>
        <p className="mt-4 leading-8 text-muted-foreground">
          The operating layer should never replace the agent relationship. It should prepare the conversation,
          remove repetitive work, and make every human touchpoint more informed.
        </p>
      </div>
    </article>
  );
}
