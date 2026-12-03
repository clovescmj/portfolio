import type { Metadata } from "next";
import { BackLink } from "@/components/project/BackButton";
import { FloatingBack } from "@/components/project/FloatingBack";
import { overlayAnchor } from "@/components/project/overlay/contract";
import { ProjectHeader } from "@/components/project/ProjectHeader";
import { Footer } from "@/components/ui/Footer";
import { contractStory } from "@/content/case-studies/contract-story";
import { getProject } from "@/content/projects";
import { Variation } from "./Variation";

/** A layout to compare with the published case. Nothing links here. */
export const metadata: Metadata = {
  title: "Lab: contrato",
  robots: { index: false, follow: false },
};

export default function Page() {
  const project = getProject("contract-template-management")!;

  return (
    <main id="main">
      <article className="bg-surface relative min-h-dvh overflow-x-clip">
        <div className="gap-hero-gap flex flex-col">
          <FloatingBack
            fold={<ProjectHeader project={project} back={<BackLink />} />}
            back={<BackLink />}
          />
          <div {...overlayAnchor("below")}>
            <Variation content={contractStory} />
            <Footer />
          </div>
        </div>
      </article>
    </main>
  );
}
