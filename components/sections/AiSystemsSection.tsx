import { Section } from "@/components/layout/Section";
import { Reveal } from "@/components/motion/Reveal";
import { ProjectTagList } from "@/components/projects/ProjectTagList";
import { portfolioData } from "@/lib/portfolio-data";

export function AiSystemsSection() {
  return (
    <Section
      id="ai-systems"
      title="AI Systems in Production"
      description="Real-world autonomous workflows built with LLM-powered orchestration."
    >
      <Reveal>
        <article className="rounded-xl border border-card-border/80 bg-white/[0.02] p-5 sm:p-6">
          <h3 className="text-lg font-semibold text-foreground sm:text-xl">
            {portfolioData.aiSystems.title}
          </h3>
          <ul className="mt-4 space-y-2 text-sm text-muted-foreground sm:text-base">
            {portfolioData.aiSystems.bullets.map((bullet) => (
              <li key={bullet} className="flex gap-2">
                <span aria-hidden="true" className="mt-[0.5rem] h-1.5 w-1.5 rounded-full bg-accent" />
                <span>{bullet}</span>
              </li>
            ))}
          </ul>
          <ProjectTagList tags={portfolioData.aiSystems.techStack} />
        </article>
      </Reveal>
    </Section>
  );
}
