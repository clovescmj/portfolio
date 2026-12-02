import type { Metadata } from "next";
import { AboutView } from "@/components/about/AboutView";
import { BackLink } from "@/components/project/BackButton";
import { about } from "@/content/about";

export const metadata: Metadata = { title: about.title, description: about.lead };

export default function AboutPage() {
  return (
    <main id="main">
      <AboutView back={<BackLink />} />
    </main>
  );
}
