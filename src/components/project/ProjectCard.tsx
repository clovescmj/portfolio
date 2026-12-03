import type { Project } from "@/content/projects";
import { cn } from "@/lib/cn";
import { ProjectCardLink } from "./ProjectCardLink";
import { ProjectCardSurface } from "./ProjectCardSurface";
import { ProjectCover } from "./ProjectCover";
import { ProjectInfo } from "./ProjectInfo";

/*
 * An article's card is half the page, and its text takes two of the page's six columns, as
 * its page's hero does. Two columns, from the card's own width (100cqw), is
 * (2 × card − one gap) ÷ 3. Stacked cards (under `lg`) keep the usual text width. The tags
 * follow the summary at the same distance as on the page, so the text isn't stretched to
 * the foot of the card.
 */
const twoColumns = "lg:max-w-[calc((200cqw-var(--spacing-column))/3)]";

/**
 * Home-page project card: the whole card is one link.
 *
 * The gradient surface is its own layer so the hover can grow the card
 * without scaling the text or the cover. Opening it is handled by the
 * intercepted route (see src/app/@modal): the project page grows out of this
 * card's rectangle. A project without a cover (an article) is a card of text only, which
 * fills the height of its row (its text stays at the top).
 */
export function ProjectCard({
  project,
  priority,
}: {
  project: Project;
  priority?: boolean;
}) {
  const id = `project-${project.slug}`;
  const textOnly = !project.cover;
  return (
    // On phones the cover pokes out of the card's top: the article keeps that room.
    <article className={cn("@container", textOnly ? "h-full" : "max-md:pt-4")}>
      <ProjectCardLink
        href={`/work/${project.slug}`}
        slug={project.slug}
        aria-labelledby={`${id}-title`}
        aria-describedby={`${id}-summary ${id}-meta`}
        className={cn(
          "rounded-card relative isolate px-8 py-10",
          textOnly
            ? "flex h-full flex-col lg:p-14"
            : "block max-md:flex max-md:flex-col @3xl:p-14",
        )}
      >
        <ProjectCardSurface />
        <ProjectInfo
          project={project}
          as="h3"
          idPrefix={id}
          onCard
          className={textOnly ? twoColumns : "@3xl:gap-30"}
        />
        <ProjectCover project={project} variant="card" priority={priority} />
      </ProjectCardLink>
    </article>
  );
}
