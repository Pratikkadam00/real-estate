import { Reveal } from "@/components/motion/reveal";
import { Badge } from "@/components/ui/badge";

export function PageHero({
  eyebrow,
  title,
  description
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <section className="relative overflow-hidden border-b border-border pt-28">
      <div className="luxury-grid absolute inset-0 opacity-60" />
      <div className="noise" />
      <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <Reveal direction="down" duration={0.55}>
          <Badge className="mb-6 border-white/10 text-[#E5E5E5]">{eyebrow}</Badge>
        </Reveal>
        <Reveal blur delay={0.08}>
          <h1 className="max-w-4xl text-4xl font-semibold text-foreground md:text-6xl">{title}</h1>
        </Reveal>
        <Reveal delay={0.18}>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-muted-foreground">{description}</p>
        </Reveal>
      </div>
    </section>
  );
}
