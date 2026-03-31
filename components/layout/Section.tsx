import type { ReactNode } from "react";
import { Container } from "@/components/layout/Container";

interface SectionProps {
  id?: string;
  title?: string;
  description?: string;
  children: ReactNode;
  className?: string;
}

export function Section({
  id,
  title,
  description,
  children,
  className,
}: SectionProps) {
  return (
    <section id={id} className={`py-14 sm:py-18 lg:py-24 ${className ?? ""}`}>
      <Container>
        {(title || description) && (
          <header className="mb-8 space-y-3 sm:mb-10">
            {title ? (
              <h2 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                {title}
              </h2>
            ) : null}
            {description ? (
              <p className="max-w-2xl text-sm text-muted-foreground sm:text-base">
                {description}
              </p>
            ) : null}
          </header>
        )}
        {children}
      </Container>
    </section>
  );
}
