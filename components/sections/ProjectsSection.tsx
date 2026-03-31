import { Section } from "@/components/layout/Section";
import { StaggerGroup, StaggerItem } from "@/components/motion/StaggerGroup";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { portfolioData } from "@/lib/portfolio-data";

export function ProjectsSection() {
  return (
    <Section
      id="projects"
      title="Projects"
      description="Production systems, AI workflows, and backend-first platforms with measurable impact."
    >
      <StaggerGroup className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
        {portfolioData.projects.map((project) => (
          <StaggerItem key={project.title}>
            <ProjectCard project={project} />
          </StaggerItem>
        ))}
      </StaggerGroup>
    </Section>
  );
}
