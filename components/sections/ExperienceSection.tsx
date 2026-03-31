import { Section } from "@/components/layout/Section";
import { Reveal } from "@/components/motion/Reveal";
import { portfolioData } from "@/lib/portfolio-data";

export function ExperienceSection() {
  return (
    <Section
      id="experience"
      title="Experience"
      description="Backend and AI engineering work focused on scalable systems and measurable outcomes."
    >
      <Reveal>
        <article className="rounded-xl border border-card-border/80 bg-white/[0.02] p-5 sm:p-6">
        <h3 className="text-lg font-semibold text-foreground">{portfolioData.experience.role}</h3>
        <ul className="mt-4 space-y-2 text-sm text-muted-foreground sm:text-base">
          {portfolioData.experience.bullets.map((bullet) => (
            <li key={bullet} className="flex gap-2">
              <span aria-hidden="true" className="mt-[0.5rem] h-1.5 w-1.5 rounded-full bg-accent" />
              <span>{bullet}</span>
            </li>
          ))}
        </ul>
        </article>
      </Reveal>
    </Section>
  );
}
