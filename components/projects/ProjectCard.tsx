import Link from "next/link";
import type { Project } from "@/types/portfolio";
import { ProjectTagList } from "@/components/projects/ProjectTagList";

interface ProjectCardProps {
  project: Project;
}

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article
      className={`group h-full rounded-xl border border-card-border/80 bg-[linear-gradient(145deg,rgba(255,255,255,0.04),rgba(255,255,255,0.02))] p-5 backdrop-blur-sm transition-all duration-300 hover:scale-[1.02] hover:border-accent/35 hover:shadow-[0_18px_45px_rgba(9,10,24,0.42)] sm:p-6 ${
        project.featured ? "lg:col-span-2" : ""
      }`}
    >
      <h3 className="text-lg font-semibold tracking-tight text-foreground sm:text-xl">
        {project.title}
      </h3>
      <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
        {project.description}
      </p>

      <ul className="mt-4 space-y-2 text-sm text-foreground/90">
        {project.highlights.map((highlight) => (
          <li key={highlight} className="flex gap-2">
            <span aria-hidden="true" className="mt-[0.45rem] h-1.5 w-1.5 rounded-full bg-accent" />
            <span className="break-words">{highlight}</span>
          </li>
        ))}
      </ul>

      <ProjectTagList tags={project.techStack} />

      <div className="mt-6 flex flex-wrap gap-2.5">
        {project.links.map((link) => (
          <Link
            key={`${project.title}-${link.label}`}
            href={link.href}
            target="_blank"
            rel="noreferrer"
            className="inline-flex h-10 min-w-[7.25rem] items-center justify-center rounded-full border border-card-border px-4 text-sm text-foreground transition-all duration-300 hover:border-accent/55 hover:bg-white/[0.04] sm:min-w-0"
          >
            {link.label}
          </Link>
        ))}
      </div>
    </article>
  );
}
