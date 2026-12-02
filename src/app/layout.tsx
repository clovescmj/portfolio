import type { Metadata, Viewport } from "next";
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
}: {
  children: React.ReactNode;
  modal: React.ReactNode;
}) {
  return (
    <html lang="en" className={sans.variable}>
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
      </body>
    </html>
  );
}
