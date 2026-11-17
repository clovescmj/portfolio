import type { Project } from "@/content/projects";
import { ProjectCardLink } from "./ProjectCardLink";
import { ProjectCardSurface } from "./ProjectCardSurface";
import { ProjectCover } from "./ProjectCover";
import { ProjectInfo, projectTitleId } from "./ProjectInfo";

/**
 * Home-page project card: the whole card is one link.
 *
 * The gradient surface is its own layer so the hover can grow the card
 * without scaling the text or the cover. Opening it is handled by the
 * intercepted route (see src/app/@modal): the project page grows out of this
 * card's rectangle.
 */
export function ProjectCard({
  project,
  instance = 0,
  priority,
}: {
  project: Project;
  /** Position in the list: keeps element ids unique if a project is listed twice. */
  instance?: number;
  priority?: boolean;
}) {
  const titleId = `${projectTitleId(project.slug)}-${instance}`;
  return (
    <article className="@container">
      <ProjectCardLink
        href={`/work/${project.slug}`}
        slug={project.slug}
        aria-labelledby={titleId}
        className="rounded-card relative isolate block px-8 py-10 @3xl:p-14"
      >
        <ProjectCardSurface />
        <ProjectInfo
          project={project}
          as="h3"
          titleId={titleId}
          onCard
          className="@3xl:gap-30"
        />
        <ProjectCover project={project} variant="card" priority={priority} />
      </ProjectCardLink>
    </article>
  );
}
