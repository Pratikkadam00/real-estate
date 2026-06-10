import Link from "next/link";
import { ArrowUpRight, ShieldCheck, Sparkles } from "lucide-react";

import { Button } from "@/components/ui/button";
import { navItems, site } from "@/lib/data";

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-background">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-[1.2fr_0.8fr_0.8fr] lg:px-8">
        <div>
          <div className="mb-5 flex items-center gap-3">
            <span className="flex size-10 items-center justify-center rounded-md border border-white/10 bg-secondary">
              <Sparkles className="size-4 text-[#E5E5E5]" />
            </span>
            <div>
              <p className="font-semibold">{site.name}</p>
              <p className="text-sm text-muted-foreground">{site.tagline}</p>
            </div>
          </div>
          <p className="max-w-xl text-sm leading-6 text-muted-foreground">
            Revenue operations infrastructure for premium real estate firms that need faster lead response,
            stronger pipeline control, and a more luxurious client experience.
          </p>
          <div className="mt-6 flex flex-wrap gap-3 text-xs text-muted-foreground">
            <span className="inline-flex items-center gap-2 rounded-md border border-border px-3 py-2">
              <ShieldCheck className="size-4 text-[#E5E5E5]" /> GDPR-aware architecture
            </span>
            <span className="rounded-md border border-border px-3 py-2">99.9% workflow monitoring</span>
          </div>
        </div>

        <div>
          <h2 className="mb-4 text-sm font-semibold">Company</h2>
          <div className="grid gap-3">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="w-fit text-sm text-muted-foreground transition-all duration-300 hover:translate-x-1 hover:text-foreground"
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/privacy"
              className="w-fit text-sm text-muted-foreground transition-all duration-300 hover:translate-x-1 hover:text-foreground"
            >
              Privacy/GDPR
            </Link>
          </div>
        </div>

        <div>
          <h2 className="mb-4 text-sm font-semibold">Start</h2>
          <p className="mb-5 text-sm leading-6 text-muted-foreground">
            See where leads leak, where admin expands, and what a sharper deal-flow engine could recover.
          </p>
          <Button asChild variant="premium">
            <Link href="/demo-booking">
              Request Partnership Access <ArrowUpRight />
            </Link>
          </Button>
        </div>
      </div>
      <div className="border-t border-border py-5">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <p>(c) {new Date().getFullYear()} {site.name}. All rights reserved.</p>
          <p>Built for agencies where response speed, trust, and operational leverage matter.</p>
        </div>
      </div>
    </footer>
  );
}
