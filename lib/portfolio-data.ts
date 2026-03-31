import type { PortfolioData } from "@/types/portfolio";

export const portfolioData: PortfolioData = {
  hero: {
    title: "Hi, I'm Aadarsh Sonkamble",
    subtitle:
      "Backend & AI Systems Engineer building scalable APIs and intelligent agent-driven systems.",
    metric: "Built a production platform with 100+ daily users and 1,000+ API requests/day.",
    primaryCta: {
      label: "View Projects",
      href: "#projects",
    },
    secondaryCta: {
      label: "Contact Me",
      href: "#contact",
    },
  },
  about: [
    "I'm a backend engineer focused on scalable systems with FastAPI and PostgreSQL, alongside practical AI agent workflows.",
    "I design high-performance APIs, optimize databases, and build production-ready architecture.",
    "I enjoy working at the intersection of backend engineering and AI to create systems that are both performant and intelligent.",
  ],
  projects: [
    {
      title: "ZenithFCM — Scalable Data Platform & Backend System",
      description:
        "Production platform serving active users with optimized API throughput and analytics-focused experiences.",
      highlights: [
        "Scaled to 100+ daily active users with consistent performance.",
        "Handled 1,000+ API requests/day with optimized backend routing.",
        "Achieved high PageSpeed and accessibility scores.",
      ],
      techStack: [
        "React",
        "Next.js App Router",
        "FastAPI",
        "PostgreSQL",
        "Supabase",
        "Chart.js",
      ],
      links: [
        { label: "Live", href: "https://zenithfcm.com" },
        { label: "GitHub", href: "https://github.com/0blank07" },
      ],
      featured: true,
    },
    {
      title: "SignalGuard — Autonomous AI Monitoring & Self-Healing",
      description:
        "AI-powered monitoring and remediation with autonomous root-cause workflows and PR-based fixes.",
      highlights: [
        "Detected anomalies from infra metrics and logs.",
        "Used LangChain and LangGraph for RCA orchestration.",
        "Automated fix generation with human-in-the-loop validation.",
      ],
      techStack: [
        "Python",
        "FastAPI",
        "PostgreSQL",
        "LangChain",
        "LangGraph",
      ],
      links: [{ label: "GitHub", href: "https://github.com/0blank07/SignalGuard" }],
    },
    {
      title: "AgentFlow — Multi-Agent Automation System",
      description:
        "Modular multi-agent architecture with task routing, memory management, and tool execution pipelines.",
      highlights: [
        "Implemented orchestration across multiple agents with shared memory.",
        "Built modular architecture for scalable workflow composition.",
        "Designed structured execution pipelines for intelligent task handling.",
      ],
      techStack: [
        "Python",
        "LangChain",
        "LangGraph",
        "FastAPI",
        "LLM APIs",
      ],
      links: [{ label: "GitHub", href: "https://github.com/0blank07/agentflow" }],
    },
    {
      title: "StoryGen AI — AI Content Generation System",
      description:
        "Prompt-to-content generation pipeline with structured AI outputs for storytelling and automation workflows.",
      highlights: [
        "Built content generation pipelines with reusable output schemas.",
        "Focused on production-friendly prompt and response shaping.",
        "Demonstrated practical AI generation use-cases with automation.",
      ],
      techStack: ["Python", "LangChain", "FastAPI", "LLM APIs"],
      links: [{ label: "GitHub", href: "https://github.com/0blank07/StoryGen" }],
    },
    {
      title: "TrackerBot — Real-Time Market Data & Analytics System",
      description:
        "High-frequency market data ingestion and analytics workflows with chart-ready outputs and trend insights.",
      highlights: [
        "Built automated pipelines for continuous market data updates.",
        "Generated charts and statistical insights from real-time feeds.",
        "Enabled data-driven tracking for improved decision-making.",
      ],
      techStack: ["Python", "APIs", "Data Processing"],
      links: [{ label: "GitHub", href: "https://github.com/0blank07/Tracker-bot" }],
    },
    {
      title: "KindQuest — Gamified Discord Automation Platform",
      description:
        "Event-driven Discord system for generating kindness challenges and tracking community participation.",
      highlights: [
        "Designed leaderboard mechanics with real-time engagement updates.",
        "Implemented automation flows for challenge generation and tracking.",
        "Built for community behavior design and retention.",
      ],
      techStack: ["Python", "Discord API"],
      links: [{ label: "GitHub", href: "https://github.com/0blank07/KindQuest" }],
    },
    {
      title: "Custom CMS (Zenith Admin System)",
      description:
        "Custom CMS integrated directly with production platform for admin workflows and content publishing.",
      highlights: [
        "Built on Next.js server architecture without Express.",
        "Designed PostgreSQL schema and query layer using node-postgres.",
        "Enabled blog publishing and production admin operations.",
      ],
      techStack: ["Next.js", "PostgreSQL", "Node.js"],
      links: [{ label: "Live", href: "https://zenithfcm.com/admin" }],
    },
  ],
  aiSystems: {
    title: "Autonomous AI Agent (Twitter/X)",
    bullets: [
      "Autonomously generates and publishes content on science, innovation, and technology.",
      "Runs full input-to-posting pipelines with scheduled and event-based execution.",
    ],
    techStack: [
      "Python",
      "LLM APIs",
      "LangChain",
      "Twitter/X API",
      "Schedulers",
    ],
  },
  experience: {
    role: "Freelance Backend & AI Engineer",
    bullets: [
      "Built scalable APIs with FastAPI.",
      "Designed and optimized PostgreSQL databases.",
      "Developed AI agents and automation pipelines.",
    ],
  },
  skills: [
    {
      category: "Backend Engineering",
      items: [
        "Python",
        "FastAPI",
        "PostgreSQL",
        "API Design",
        "System Design",
      ],
    },
    {
      category: "AI & Automation",
      items: [
        "LangChain",
        "LangGraph",
        "AI Agents",
        "LLM Integration",
        "Workflow Automation",
      ],
    },
  ],
  hackathons: [
    "AgentathonX 2026 – India's First AI Agentathon",
    "GitLab AI Hackathon",
    "INNOSpark Pitch Competition",
    "Midnight Hackers",
  ],
  education: [
    "B.Sc. Computer Science, Savitribai Phule Pune University (SPPU)",
    "Post Graduate Program in AI and Machine Learning (Purdue University partnered program with IBM)",
  ],
  contact: [
    {
      label: "Email",
      href: "mailto:aadarshsonkamble@outlook.com",
      icon: "email",
    },
    { label: "GitHub", href: "https://github.com/0blank07", icon: "github" },
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/aadarshsonkamble/",
      icon: "linkedin",
    },
    { label: "Twitter/X", href: "https://x.com/_0Blank", icon: "twitter" },
    {
      label: "Portfolio",
      href: "https://aadarshsonkamble.dev",
      icon: "portfolio",
    },
  ],
};
