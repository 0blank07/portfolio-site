import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://aadarshsonkamble.dev"),
  title: {
    default: "Aadarsh Sonkamble | Backend & AI Systems Engineer",
    template: "%s | Aadarsh Sonkamble",
  },
  description:
    "Portfolio of Aadarsh Sonkamble, a Backend & AI Systems Engineer building scalable APIs and intelligent systems.",
  keywords: [
    "Aadarsh Sonkamble",
    "Backend Engineer",
    "AI Systems Engineer",
    "FastAPI",
    "PostgreSQL",
    "LangChain",
    "LangGraph",
    "Portfolio",
  ],
  authors: [{ name: "Aadarsh Sonkamble", url: "https://aadarshsonkamble.dev" }],
  creator: "Aadarsh Sonkamble",
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: "Aadarsh Sonkamble | Backend & AI Systems Engineer",
    description:
      "Backend engineering, AI agents, FastAPI systems, and production-grade architecture.",
    url: "https://aadarshsonkamble.dev",
    siteName: "Aadarsh Portfolio",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Aadarsh Sonkamble | Backend & AI Systems Engineer",
    description:
      "Backend engineering, AI agents, FastAPI systems, and production-grade architecture.",
    creator: "@_0Blank",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const themeInitScript = `(() => {
    try {
      const storedTheme = localStorage.getItem("theme");
      const preferredTheme = window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
      const theme = storedTheme === "light" || storedTheme === "dark" ? storedTheme : preferredTheme;
      document.documentElement.dataset.theme = theme;
      document.documentElement.style.colorScheme = theme;
    } catch (_) {}
  })();`;

  return (
    <html lang="en" className={`${inter.variable} h-full antialiased`} suppressHydrationWarning>
      <body className="min-h-full bg-background text-foreground font-sans transition-colors duration-300">
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <a href="#hero" className="skip-link">
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
