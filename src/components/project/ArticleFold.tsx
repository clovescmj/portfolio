import type { ReactNode } from "react";
import { Container } from "@/components/ui/Container";
import type { ProjectSummary } from "@/content/projects";
import { cn } from "@/lib/cn";
import { overlayAnchor } from "./overlay/contract";
import { heroBand } from "./ProjectHeader";
import { ProjectInfo } from "./ProjectInfo";

/**
 * An article's page, read as a document: the hero's text stays on the first two columns,
 * where the card has it, and the writing runs beside it from the same height, on the third
 * to the sixth. On narrow screens it goes under it. The hero's gradient is a band behind
 * the top of both, as it has no content of its own to give it a height.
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
    <div className="relative">
      <div aria-hidden className={cn(heroBand, "absolute inset-x-0 top-0 h-[40rem]")} />
      <Container className="relative flex flex-col gap-14 pt-12">
        {back}
        <div className="gap-x-column gap-y-hero-gap grid lg:grid-cols-6">
          <header className="lg:col-span-2">
            <ProjectInfo project={project} as="h1" />
          </header>
          <div {...overlayAnchor("below")} className="lg:col-span-4 lg:col-start-3">
            {children}
          </div>
        </div>
      </Container>
    </div>
  );
}
