import { Section } from "@/components/layout/Section";
import { Reveal } from "@/components/motion/Reveal";
import { portfolioData } from "@/lib/portfolio-data";

export function AboutSection() {
  return (
    <Section
      id="about"
      title="About"
      description="I build high-performance backend systems and practical AI workflows that are production focused."
    >
      <Reveal className="space-y-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
        {portfolioData.about.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </Reveal>
    </Section>
  );
}
