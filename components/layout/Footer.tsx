import { Container } from "@/components/layout/Container";
import { Reveal } from "@/components/motion/Reveal";

export function Footer() {
  return (
    <footer className="border-t border-card-border/70 py-8">
      <Container>
        <Reveal>
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} Aadarsh Sonkamble. Built with Next.js.
          </p>
        </Reveal>
      </Container>
    </footer>
  );
}
