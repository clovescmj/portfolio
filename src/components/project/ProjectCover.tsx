import Image from "next/image";
import type { Project } from "@/content/projects";
import { cn } from "@/lib/cn";
import { overlayAnchor } from "./overlay/contract";

/**
 * The laptop mockup. On wide containers it is pulled out of the card so it
 * bleeds above, below and past the right edge, exactly as designed; on
 * narrow ones it simply sits under the text.
 *
 * Placement is expressed in `cqw` (1% of the nearest `@container`'s width),
 * so the overlap scales with the card instead of breaking between
 * breakpoints. The numbers are the Figma offsets ÷ container width:
 *   card   → 371 / 1319, -149 / 1319, 1078 / 1319
 *   header → 373 / 1312, -203 / 1312, 1078 / 1312
 * (the artwork has transparent padding, hence the negative `top`).
 */
const placement = {
  card: "@3xl:left-[28.13cqw] @3xl:top-[-11.33cqw] @3xl:w-[81.73cqw]",
  header: "@3xl:left-[28.43cqw] @3xl:top-[-15.5cqw] @3xl:w-[82.16cqw]",
} as const;

type ProjectCoverProps = {
  project: Pick<Project, "slug" | "cover" | "coverAlt">;
  variant: keyof typeof placement;
  priority?: boolean;
};

export function ProjectCover({ project, variant, priority = false }: ProjectCoverProps) {
  return (
    <div
      {...overlayAnchor("cover")}
      className={cn(
        "pointer-events-none mt-8 w-full @3xl:absolute @3xl:mt-0 @3xl:max-w-none",
        placement[variant],
      )}
    >
      <Image
        src={project.cover}
        alt={project.coverAlt}
        priority={priority}
        sizes="(min-width: 768px) 1100px, 100vw"
        className="h-auto w-full"
      />
    </div>
  );
}
