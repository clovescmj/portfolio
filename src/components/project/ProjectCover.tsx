import Image from "next/image";
import type { Project } from "@/content/projects";
import { cn } from "@/lib/cn";
import { overlayAnchor } from "./overlay/contract";

/**
 * The laptop mockup. On wide containers it is pulled out of the card, centred on its
 * height, so it bleeds above and below it by the same amount; on narrow ones it simply
 * sits under the text.
 *
 * Horizontally it is centred on the free space beside the text: from the text column's
 * right edge (the card's 3.5rem padding + the text, see ProjectInfo) to the container's
 * right edge. The page header uses the same axis, so nothing moves when the card opens.
 * The image is wider than that space because of its transparent margins. Every cover file
 * has its devices (not their shadows) centred in the canvas; one that doesn't will sit
 * off centre.
 *
 * Widths are the Figma sizes ÷ container width, in `cqw` (1% of the nearest
 * `@container`'s width): card 1078 / 1319, header 1078 / 1312. `my-auto` between the two
 * vertical insets splits the overflow in two. On the card the bottom inset is 48, which
 * lifts the devices 24 above that centre.
 */
const area =
  "@3xl:left-[calc((3.5rem+min(var(--container-info),36cqw)+100cqw-var(--cover-width))/2)] @3xl:w-(--cover-width)";

const placement = {
  card: "@3xl:bottom-12 @3xl:[--cover-width:81.73cqw]",
  header: "@3xl:bottom-0 @3xl:[--cover-width:82.16cqw]",
} as const;

type ProjectCoverProps = {
  project: Pick<Project, "slug" | "cover" | "coverAlt">;
  variant: keyof typeof placement;
  priority?: boolean;
};

export function ProjectCover({ project, variant, priority = false }: ProjectCoverProps) {
  if (!project.cover) return null;

  return (
    <div
      {...overlayAnchor("cover")}
      className={cn(
        "pointer-events-none mt-8 w-full @3xl:absolute @3xl:top-0 @3xl:my-auto @3xl:h-fit @3xl:max-w-none",
        area,
        placement[variant],
      )}
    >
      <Image
        src={project.cover}
        alt={project.coverAlt ?? ""}
        priority={priority}
        sizes="(min-width: 768px) 1100px, 100vw"
        className="h-auto w-full"
      />
    </div>
  );
}
