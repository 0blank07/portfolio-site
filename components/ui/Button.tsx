import Link from "next/link";
import type { ReactNode } from "react";

type ButtonVariant = "primary" | "secondary";

interface ButtonProps {
  href: string;
  children: ReactNode;
  variant?: ButtonVariant;
  className?: string;
}

const variants: Record<ButtonVariant, string> = {
  primary:
    "bg-foreground text-background border border-transparent hover:shadow-[0_0_0_1px_rgba(255,255,255,0.45),0_10px_36px_rgba(124,140,255,0.22)]",
  secondary:
    "bg-transparent text-foreground border border-card-border hover:border-foreground/50 hover:bg-white/5",
};

export function Button({
  href,
  children,
  variant = "primary",
  className,
}: ButtonProps) {
  const isExternal = href.startsWith("http://") || href.startsWith("https://");

  return (
    <Link
      href={href}
      target={isExternal ? "_blank" : undefined}
      rel={isExternal ? "noreferrer" : undefined}
      className={`inline-flex h-11 items-center justify-center rounded-full px-5 text-sm font-medium transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent sm:h-12 sm:px-6 sm:text-base ${variants[variant]} ${className ?? ""}`}
    >
      {children}
    </Link>
  );
}
