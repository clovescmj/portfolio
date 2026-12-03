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

/**
 * On phones the card's text is narrower than the page's by the card's padding. While the card
 * grows (--card-mix: 1 → 0) the page's text takes the same width, so its lines break as on
 * the card and none of it is cut off.
 */
export const growingText =
  "max-md:max-w-[min(var(--container-info),100%-var(--card-mix,0)*4rem)]";

/**
 * Phones: the text reflows to fewer lines as the card grows, which can leave a hero shorter
 * than the card; the card's gradient still reaches the card's foot.
 */
export const bandFoot =
  "max-md:before:bottom-auto max-md:before:h-[calc(max(100%,var(--card-offset,0px)+var(--card-h,0px))+var(--card-ext,0px))]";

/** Project-page hero band: back control, intro text and the cover bleeding out of the band. */
export function ProjectHeader({
  project,
  back,
}: {
  project: ProjectSummary;
  back: ReactNode;
}) {
  return (
    <header // On phones the page is shifted right by more than the card's margin while the card
      // grows: the band reaches further left (same content box) or the white behind it
      // shows beside the card, more as the card's gradient fades.
      className={cn(
        heroBand,
        "relative pt-12 pb-14 max-md:-ml-8 max-md:pt-4 max-md:pb-6 max-md:pl-8",
        bandFoot,
      )}
    >
      <Container className="flex flex-col gap-14">
        {back}
        <div className="@container relative max-md:flex max-md:flex-col">
          <ProjectInfo
            project={project}
            as="h1"
            className={cn(growingText, "@3xl:gap-30")}
          />
          <ProjectCover project={project} variant="header" priority />
        </div>
      </Container>
    </header>
  );
}
