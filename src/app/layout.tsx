import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
  ),
  title: {
    default: "Alikhan Nauanov | Software Engineering Student — Backend & AI",
    template: "%s | Alikhan Nauanov",
  },
  description:
    "Personal portfolio of Alikhan Nauanov, a Software Engineering student exploring backend development, AI, machine learning, and modern product engineering.",
  openGraph: {
    type: "website",
    siteName: "My World — Alikhan Nauanov",
    images: [{ url: "/images/social.png", width: 1200, height: 630 }],
  },
  twitter: { card: "summary_large_image", images: ["/images/social.png"] },
  icons: { icon: "/favicon.svg" },
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body>
        <a href="#main-content" className="skip-link">
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
