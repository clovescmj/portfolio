import type { ProjectSummary } from "@/content/projects";
import { cn } from "@/lib/cn";
import { overlayAnchor } from "./overlay/contract";

type ProjectInfoProps = {
  project: ProjectSummary;
  /** Heading element: `h1` on the project page, `h3` in the home list (under "Selected work"). */
  as?: "h1" | "h2" | "h3";
  /**
   * Set where something needs to point at the parts (the card names and describes its
   * link with them): they get the ids `${idPrefix}-title`, `-summary` and `-meta`.
   */
  idPrefix?: string;
  /** On the home card the meta line is black like the rest; on the project page, grey. */
  onCard?: boolean;
  className?: string;
};

/** Title, summary and `Company | disciplines` line. Shared by the card and the page header. */
export function ProjectInfo({
  project,
  as: Heading = "h2",
  idPrefix,
  onCard = false,
  className,
}: ProjectInfoProps) {
  return (
    <div
      className={cn(
        "relative z-10 flex w-full flex-col gap-8",
        "max-w-info",
        // Beside a cover the text leaves it more room (ProjectCover centres on the rest).
        project.cover
          ? "@3xl:max-w-[min(var(--container-info),36cqw)]"
          : "@3xl:max-w-[min(var(--container-info),42cqw)]",
        className,
      )}
    >
      <div className="flex flex-1 flex-col gap-4">
        <Heading
          id={idPrefix && `${idPrefix}-title`}
          {...overlayAnchor("title")}
          className={cn(
            "text-ink text-balance",
            project.cover ? "text-title" : "text-title-sm",
          )}
        >
          {/* A hyphenated word stays on one line. */}
          {project.title.split(/(\S+-\S+)/).map((part, index) =>
            index % 2 ? (
              <span key={part} className="whitespace-nowrap">
                {part}
              </span>
            ) : (
              part
            ),
          )}
        </Heading>
        <p id={idPrefix && `${idPrefix}-summary`} className="text-body text-ink flex-1">
          {project.summary}
        </p>
      </div>
      <p
        id={idPrefix && `${idPrefix}-meta`}
        className={cn("text-meta", onCard ? "text-ink" : "text-ink-muted")}
      >
        <strong className="font-bold">{project.company}</strong>
        {" | "}
        {project.disciplines.join(", ")}
      </p>
    </div>
  );
}
