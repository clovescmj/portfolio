import type { ReactNode } from "react";
import type { ProjectSummary } from "@/content/projects";
import { Container } from "@/components/ui/Container";
import { cn } from "@/lib/cn";
import { ProjectCover } from "./ProjectCover";
import { ProjectInfo } from "./ProjectInfo";

/**
 * The hero's background. While the overlay animates, the card's own gradient is laid over
 * the hero's, exactly where the card sits on the page (flat colour above and below it, so
 * the hero's own white never shows around the shrinking frame), and fades out
 * (--card-mix: 1 → 0). Whoever uses it must be positioned.
 */
export const heroBand = cn(
  "bg-hero-gradient isolate",
  "before:bg-card-over-hero before:pointer-events-none before:absolute before:inset-x-0 before:top-0 before:bottom-[calc(-1*var(--card-ext,0px))] before:-z-10 before:opacity-[var(--card-mix,0)] before:content-['']",
);

/** Project-page hero band: back control, intro text and the cover bleeding out of the band. */
export function ProjectHeader({
  project,
  back,
}: {
  project: ProjectSummary;
  back: ReactNode;
}) {
  return (
    <header className={cn(heroBand, "relative pt-12 pb-14")}>
      <Container className="flex flex-col gap-14">
        {back}
        <div className="@container relative">
          <ProjectInfo project={project} as="h1" className="@3xl:gap-30" />
          <ProjectCover project={project} variant="header" priority />
        </div>
      </Container>
    </header>
  );
}
