import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { EntranceLatch } from "@/components/ui/EntranceLatch";
import { site } from "@/content/site";
import { sans } from "./fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: site.title, template: `%s — ${site.name}` },
  description: site.description,
  openGraph: { title: site.title, description: site.description, type: "website" },
};

// A meta tag can't read a CSS token: this is --color-surface (tokens.css).
export const viewport: Viewport = { themeColor: "#ffffff" };

export default function RootLayout({
  children,
  modal,
  sheet,
}: {
  children: React.ReactNode;
  modal: React.ReactNode;
  sheet: React.ReactNode;
}) {
  return (
    // Chrome on iPhone adds an attribute of its own to <html> before React loads. This
    // silences that mismatch, on this element's attributes only.
    <html lang="en" className={sans.variable} suppressHydrationWarning>
      <body className="font-sans antialiased">
        <a
          href="#main"
          className="bg-ink text-surface z-skip-link sr-only rounded px-4 py-2 focus:not-sr-only focus:fixed focus:top-4 focus:left-4"
        >
          Skip to content
        </a>
        <EntranceLatch />
        {children}
        {modal}
        {/* After `modal`, so About opens on top of a project. */}
        {sheet}
        {/* Visit counts (Umami). Only on the real domain: dev and preview addresses
            stay out of the numbers. */}
        <Script
          src="https://cloud.umami.is/script.js"
          data-website-id="78a29146-a745-4f41-9ed0-9c6aab5ea570"
          data-domains="cloves.work,www.cloves.work"
        />
      </body>
    </html>
  );
}
