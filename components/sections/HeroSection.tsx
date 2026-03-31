import { Section } from "@/components/layout/Section";
import { Reveal } from "@/components/motion/Reveal";
import { Button } from "@/components/ui/Button";
import { portfolioData } from "@/lib/portfolio-data";

export function HeroSection() {
  return (
    <Section id="hero" className="pt-24 sm:pt-28 lg:pt-32">
      <Reveal className="max-w-3xl space-y-5">
        <p className="text-sm font-medium uppercase tracking-[0.2em] text-muted-foreground">
          Backend & AI Systems Engineer
        </p>
        <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">
          {portfolioData.hero.title}
        </h1>
        <p className="text-base leading-relaxed text-muted-foreground sm:text-lg">
          {portfolioData.hero.subtitle}
        </p>
        <p className="text-sm text-foreground/90 sm:text-base">{portfolioData.hero.metric}</p>
      </Reveal>

      <Reveal delay={0.08} className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
        <Button href={portfolioData.hero.primaryCta.href} className="w-full sm:w-auto">
          {portfolioData.hero.primaryCta.label}
        </Button>
        <Button href={portfolioData.hero.secondaryCta.href} variant="secondary" className="w-full sm:w-auto">
          {portfolioData.hero.secondaryCta.label}
        </Button>
      </Reveal>
    </Section>
  );
}
