import { Section } from "@/components/layout/Section";
import { Reveal } from "@/components/motion/Reveal";
import { portfolioData } from "@/lib/portfolio-data";

export function SkillsSection() {
  return (
    <Section
      id="skills"
      title="Skills"
      description="Backend engineering, AI agent systems, and supporting production tooling."
    >
      <Reveal className="space-y-6">
        {portfolioData.skills.map((group) => (
          <article key={group.category} className="space-y-3">
            <h3 className="text-base font-semibold text-foreground sm:text-lg">{group.category}</h3>
            <ul className="flex flex-wrap gap-2.5">
              {group.items.map((item) => (
                <li
                  key={`${group.category}-${item}`}
                  className="rounded-full border border-card-border/80 px-3 py-1 text-xs text-muted-foreground transition-colors hover:border-accent/45 hover:text-foreground sm:text-sm"
                >
                  {item}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </Reveal>
    </Section>
  );
}
