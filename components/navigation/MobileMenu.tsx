"use client";

import Link from "next/link";
import { useEffect } from "react";

interface MobileMenuProps {
  links: Array<{ href: string; label: string }>;
  isOpen: boolean;
  onClose: () => void;
}

export function MobileMenu({ links, isOpen, onClose }: MobileMenuProps) {
  useEffect(() => {
    const onEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    if (!isOpen) return;
    window.addEventListener("keydown", onEscape);
    return () => {
      window.removeEventListener("keydown", onEscape);
    };
  }, [isOpen, onClose]);

  return (
    <div
      aria-hidden={!isOpen}
      className={`absolute left-0 top-full z-40 w-full border-b border-card-border/80 bg-background/95 backdrop-blur-xl transition-all duration-200 lg:hidden ${
        isOpen ? "visible opacity-100" : "invisible opacity-0"
      }`}
    >
      <nav aria-label="Mobile navigation" className="mx-auto max-w-6xl px-5 py-4 sm:px-6">
        <ul className="space-y-2.5">
          {links.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                onClick={onClose}
                className="block rounded-lg px-3 py-3.5 text-base font-medium text-foreground/95 transition-colors hover:bg-white/5"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}
