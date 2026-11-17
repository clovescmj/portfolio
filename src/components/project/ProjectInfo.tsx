import type { Project } from "@/content/projects";
import { cn } from "@/lib/cn";
import { overlayAnchor } from "./overlay/contract";

type ProjectInfoProps = {
  project: Project;
  /** Heading element: `h1` on the project page, `h3` in the home list (under "Selected work"). */
  as?: "h1" | "h2" | "h3";
  /** Set where something needs to point at the title (the card's `aria-labelledby`). */
  titleId?: string;
  /** The card on the home is set in pure black; the project page uses the regular ink. */
  onCard?: boolean;
  className?: string;
};

export const projectTitleId = (slug: string) => `project-title-${slug}`;

/** Title, summary and `Company | disciplines` line. Shared by the card and the page header. */
export function ProjectInfo({
  project,
  as: Heading = "h2",
  titleId,
  onCard = false,
  className,
}: ProjectInfoProps) {
  return (
    <div
      className={cn(
        "max-w-info relative z-10 flex w-full flex-col gap-8 @3xl:max-w-[min(var(--container-info),42cqw)]",
        className,
      )}
    >
      <div className="flex flex-1 flex-col gap-4">
        <Heading
          id={titleId}
          {...overlayAnchor("title")}
          className={cn(
            "text-title text-balance",
            onCard ? "text-ink-strong" : "text-ink",
          )}
        >
          {project.title}
        </Heading>
        <p className={cn("text-body flex-1", onCard ? "text-ink-strong" : "text-ink")}>
          {project.summary}
        </p>
      </div>
      <p className={cn("text-meta", onCard ? "text-ink-strong" : "text-ink-meta")}>
        <strong className="font-bold">{project.company}</strong>
        {" | "}
        {project.disciplines.join(", ")}
      </p>
    </div>
  );
}
