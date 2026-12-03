import type { ReactNode } from "react";
import { CaseBody } from "@/components/case-study/CaseBody";
import { Footer } from "@/components/ui/Footer";
import { cn } from "@/lib/cn";
import type { Project } from "@/content/projects";
import { ArticleFold } from "./ArticleFold";
import { FloatingBack } from "./FloatingBack";
import { overlayAnchor } from "./overlay/contract";
import { ProjectHeader } from "./ProjectHeader";

/**
 * The whole project page, independent of where it is shown: as the standalone
 * route (/work/[slug]) or inside the overlay that grows out of the home card.
 * `back` is the control that leaves the page, which differs between the two.
 * It is an `<article>` (a self-contained case study), so its `<header>` is the article's
 * header and never a page-level banner, in the standalone page or inside the overlay dialog.
 */
export function ProjectView({ project, back }: { project: Project; back: ReactNode }) {
  // An article has no cover to head it: its writing starts beside the title.
  const article = project.body.layout === "article";
  const story = ["contract-templates", "loft-app"].includes(project.body.layout);
  const body = <CaseBody body={project.body} />;

  return (
    <article // While a phone's card grows the page sits to the right of the card's edge, and
      // clipping it would leave a white strip there.
      className="bg-surface relative min-h-dvh overflow-x-clip max-md:in-data-growing:overflow-x-visible"
    >
      <div className={cn("flex flex-col", story ? "gap-hero-gap-story" : "gap-hero-gap")}>
        <FloatingBack
          fold={
            article ? (
              <ArticleFold project={project} back={back}>
                {body}
              </ArticleFold>
            ) : (
              <ProjectHeader project={project} back={back} />
            )
          }
          back={back}
        />
        <div {...overlayAnchor("below")}>
          {!article && body}
          <Footer />
        </div>
      </div>
    </article>
  );
}
