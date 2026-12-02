import type { ReactNode } from "react";
import type { ProjectSummary } from "@/content/projects";
import { Container } from "@/components/ui/Container";
import { ProjectCover } from "./ProjectCover";
import { ProjectInfo } from "./ProjectInfo";

/** Project-page hero band: back control, intro text and the cover bleeding out of the band. */
export function ProjectHeader({
  project,
  back,
}: {
  project: ProjectSummary;
  back: ReactNode;
}) {
  return (
    <header
      className={[
        "bg-hero-gradient relative isolate pt-12 pb-14",
        // While the overlay animates, the card's own gradient is laid over the hero's,
        // exactly where the card sits on the page (flat colour above and below it, so the hero's own
        // white never shows around the shrinking frame), and fades out (--card-mix: 1 → 0).
        "before:bg-card-over-hero before:pointer-events-none before:absolute before:inset-x-0 before:top-0 before:bottom-[calc(-1*var(--card-ext,0px))] before:-z-10 before:opacity-[var(--card-mix,0)] before:content-['']",
      ].join(" ")}
    >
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
