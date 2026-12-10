import { getImageProps } from "next/image";
import { preload } from "react-dom";
import { ARTICLE_IMAGE_SIZES } from "@/components/case-study/ArticleBody";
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
  // An article opening on a picture: it is fetched with the home page, behind everything
  // else, so it is already there when the page grows out of this card.
  const opening =
    project.body.layout === "article" ? project.body.content.opening : undefined;
  if (opening) {
    const { srcSet, sizes, src } = getImageProps({
      src: opening.image,
      alt: "",
      sizes: ARTICLE_IMAGE_SIZES,
    }).props;
    preload(src, {
      as: "image",
      imageSrcSet: srcSet,
      imageSizes: sizes,
      fetchPriority: "low",
    });
  }
  return (
    <article className={cn("@container", textOnly && "h-full")}>
      <ProjectCardLink
        href={`/work/${project.slug}`}
        slug={project.slug}
        aria-labelledby={`${id}-title`}
        aria-describedby={`${id}-summary ${id}-meta`}
        className={cn(
          "rounded-card relative isolate px-8 py-10",
          textOnly
            ? "flex h-full flex-col lg:p-14"
            : // Stacked, the cover pokes out of the card's top: the margin keeps that room.
              "flex flex-col @max-3xl:mt-4 @3xl:block @3xl:p-14",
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
