import { Section } from "@/components/layout/Section";
import { StaggerGroup, StaggerItem } from "@/components/motion/StaggerGroup";
import { portfolioData } from "@/lib/portfolio-data";

export function EducationSection() {
  return (
    <Section id="education" title="Education & Hackathons">
      <StaggerGroup className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <StaggerItem>
          <article className="rounded-xl border border-card-border/80 bg-white/[0.02] p-5 sm:p-6">
            <h3 className="text-base font-semibold text-foreground sm:text-lg">Education</h3>
            <ul className="mt-4 space-y-3 text-sm text-muted-foreground sm:text-base">
              {portfolioData.education.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>
        </StaggerItem>

        <StaggerItem>
          <article className="rounded-xl border border-card-border/80 bg-white/[0.02] p-5 sm:p-6">
            <h3 className="text-base font-semibold text-foreground sm:text-lg">Hackathons</h3>
            <ul className="mt-4 space-y-2 text-sm text-muted-foreground sm:text-base">
              {portfolioData.hackathons.map((item) => (
                <li key={item} className="flex gap-2">
                  <span aria-hidden="true" className="mt-[0.5rem] h-1.5 w-1.5 rounded-full bg-accent" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </article>
        </StaggerItem>
      </StaggerGroup>
    </Section>
  );
}
