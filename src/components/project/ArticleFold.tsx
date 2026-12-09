import type { ReactNode } from "react";
import { Container } from "@/components/ui/Container";
import type { ProjectSummary } from "@/content/projects";
import { cn } from "@/lib/cn";
import { overlayAnchor } from "./overlay/contract";
import { bandFoot, growingText, heroBand } from "./ProjectHeader";
import { ProjectInfo } from "./ProjectInfo";

/**
 * An article's page, read as a document: the hero's text stays on the first two columns,
 * where the card has it, and the writing runs beside it from the same height, on the third
 * to the sixth. On narrow screens it goes under it. The hero's gradient is a band behind
 * the top of both, as it has no content of its own to give it a height (phones: see below).
 */
export function ArticleFold({
  project,
  back,
  children,
}: {
  project: ProjectSummary;
  back: ReactNode;
  children: ReactNode;
}) {
  return (
    <div className="@container relative">
      <div
        aria-hidden
        className={cn(heroBand, "absolute inset-x-0 top-0 h-[40rem] max-md:hidden")}
      />
      {/* The same room above the close button as on a case (ProjectHeader). */}
      <Container className="relative isolate flex flex-col gap-14 pt-12 max-md:pt-4">
        {back}
        <div className="gap-x-column gap-y-between-sections md:gap-y-hero-gap grid lg:grid-cols-6">
          <header className="max-md:relative lg:col-span-2">
            {/* On phones the page is a case's without the image, so the gradient is the hero's
                alone, as in ProjectHeader: from the top of the page (7rem up: the padding,
                the close button and the gap) to 1.5rem under the text, edge to edge and
                further left while the card grows. */}
            <div
              aria-hidden
              className={cn(
                heroBand,
                bandFoot,
                "-right-gutter absolute -top-28 -bottom-6 -left-[calc(var(--spacing-gutter)+2rem)] -z-10 md:hidden",
              )}
            />
            <ProjectInfo project={project} as="h1" className={growingText} />
          </header>
          <div {...overlayAnchor("below")} className="lg:col-span-4 lg:col-start-3">
            {children}
          </div>
        </div>
      </Container>
    </div>
  );
}
