import Link from "next/link";
import { Section } from "@/components/layout/Section";
import { StaggerGroup, StaggerItem } from "@/components/motion/StaggerGroup";
import { portfolioData } from "@/lib/portfolio-data";

export function ContactSection() {
  return (
    <Section
      id="contact"
      title="Contact"
      description="Open to backend engineering, AI systems, and product-focused collaboration."
    >
      <StaggerGroup className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {portfolioData.contact.map((link) => (
          <StaggerItem key={link.href}>
            <div>
              <Link
                href={link.href}
                target={link.href.startsWith("mailto:") ? undefined : "_blank"}
                rel={link.href.startsWith("mailto:") ? undefined : "noreferrer"}
                className="group flex h-full items-center justify-between rounded-xl border border-card-border/80 bg-white/[0.02] p-4 transition-all duration-300 hover:scale-[1.01] hover:border-accent/40 hover:bg-white/[0.04]"
              >
                <span className="text-sm font-medium text-foreground sm:text-base">
                  {link.label}
                </span>
                <span className="text-sm text-muted-foreground transition-colors group-hover:text-foreground">
                  {link.href.startsWith("mailto:") ? "Email" : "Open"}
                </span>
              </Link>
            </div>
          </StaggerItem>
        ))}
      </StaggerGroup>
    </Section>
  );
}
