import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { Reveal } from "@/components/motion/Reveal";
import { portfolioData } from "@/lib/portfolio-data";

function FooterIcon({ type }: { type: "email" | "github" | "linkedin" | "twitter" | "portfolio" }) {
  switch (type) {
    case "email":
      return <span aria-hidden="true">✉</span>;
    case "github":
      return <span aria-hidden="true">GH</span>;
    case "linkedin":
      return <span aria-hidden="true">in</span>;
    case "twitter":
      return <span aria-hidden="true">X</span>;
    case "portfolio":
      return <span aria-hidden="true">◉</span>;
    default:
      return null;
  }
}

export function Footer() {
  return (
    <footer className="border-t border-card-border/70 py-8">
      <Container>
        <Reveal>
          <div className="space-y-5">
            <div className="flex flex-wrap gap-2.5">
              {portfolioData.contact.map((link) => (
                <Link
                  key={`footer-${link.label}`}
                  href={link.href}
                  target={link.href.startsWith("mailto:") ? undefined : "_blank"}
                  rel={link.href.startsWith("mailto:") ? undefined : "noreferrer"}
                  className="inline-flex items-center gap-2 rounded-full border border-card-border/80 px-3 py-1.5 text-xs text-muted-foreground transition-colors hover:border-accent/50 hover:text-foreground sm:text-sm"
                >
                  <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-white/[0.03] text-[11px] font-semibold">
                    <FooterIcon type={link.icon} />
                  </span>
                  <span>{link.label}</span>
                </Link>
              ))}
            </div>
            <p className="text-sm text-muted-foreground">
              © {new Date().getFullYear()} Aadarsh Sonkamble. Backend & AI Systems Engineer.
            </p>
          </div>
        </Reveal>
      </Container>
    </footer>
  );
}
