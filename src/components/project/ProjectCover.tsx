import Image from "next/image";
import type { Project } from "@/content/projects";
import { cn } from "@/lib/cn";
import { overlayAnchor } from "./overlay/contract";

/**
 * The laptop mockup. On wide containers it is pulled out of the card, centred on its
 * height, so it bleeds above and below it by the same amount; on narrow ones it simply
 * sits under the text.
 *
 * Placement is expressed in `cqw` (1% of the nearest `@container`'s width), so the overlap
 * scales with the card instead of breaking between breakpoints. The numbers are the Figma
 * offsets ÷ container width:
 *   card   → 371 / 1319, 1078 / 1319
 *   header → 373 / 1312, 1078 / 1312
 * `my-auto` between the two insets splits the overflow in two. On the card the bottom
 * inset is 48, which lifts the devices 24 above that centre.
 */
const placement = {
  card: "@3xl:bottom-12 @3xl:left-[28.13cqw] @3xl:w-[81.73cqw]",
  header: "@3xl:bottom-0 @3xl:left-[28.43cqw] @3xl:w-[82.16cqw]",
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
