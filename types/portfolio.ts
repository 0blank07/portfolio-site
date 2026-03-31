export interface ProjectLink {
  label: string;
  href: string;
}

export interface Project {
  title: string;
  description: string;
  highlights: string[];
  techStack: string[];
  links: ProjectLink[];
  featured?: boolean;
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export interface ContactLink {
  label: string;
  href: string;
  icon: "email" | "github" | "linkedin" | "twitter" | "portfolio";
}

export interface PortfolioData {
  hero: {
    title: string;
    subtitle: string;
    metric: string;
    primaryCta: {
      label: string;
      href: string;
    };
    secondaryCta: {
      label: string;
      href: string;
    };
  };
  about: string[];
  projects: Project[];
  aiSystems: {
    title: string;
    bullets: string[];
    techStack: string[];
  };
  experience: {
    role: string;
    bullets: string[];
  };
  skills: SkillGroup[];
  hackathons: string[];
  education: string[];
  contact: ContactLink[];
}
