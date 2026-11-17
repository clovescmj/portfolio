import localFont from "next/font/local";

/** Braun Linear (the Figma typeface), self-hosted. Feeds the `--font-sans` token. */
export const sans = localFont({
  src: [
    { path: "../fonts/BraunLinear-Regular.woff2", weight: "400", style: "normal" },
    { path: "../fonts/BraunLinear-Medium.woff2", weight: "500", style: "normal" },
    { path: "../fonts/BraunLinear-Bold.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-sans-loaded",
  display: "swap",
});
