import { PageImage } from "@/components/ui/PageImage";
import type { Project } from "@/content/projects";
import { cn } from "@/lib/cn";
import { overlayAnchor } from "./overlay/contract";

/**
 * The laptop mockup. On wide containers it is pulled out of the card, centred on its
 * height, so it bleeds above and below it by the same amount; on narrow ones (under
 * `@3xl`, 768) there is no room beside the text, and it sits above it.
 *
 * Horizontally it is centred on the free space beside the text: from the text column's
 * right edge (the card's 3.5rem padding + the text, see ProjectInfo) to the container's
 * right edge. The page header uses the same axis, so nothing moves when the card opens.
 * The image is wider than that space because of its transparent margins. Every cover file
 * has its devices (not their shadows) centred in the canvas; one that doesn't will sit
 * off centre.
 *
 * The width is the Figma size ÷ container width, in `cqw` (1% of the nearest
 * `@container`'s width), 1078 / 1319. `my-auto` between the two vertical insets splits the
 * overflow in two, and the bottom inset of 48 lifts the devices 24 above that centre. Card
 * and header use the same numbers, so the cover keeps its size and its place next to the
 * title while the card opens.
 *
 * Narrow containers: the cover comes first, above the title, on the card and on the page
 * alike, and 25% wider than the text column. It is the same size and the same distance
 * from the title on both, so it travels with the title when the card opens. Every cover
 * file has 19% of its height transparent above and below the devices (15.8cqw at this
 * width, at 3:2): the margins take that back, so the devices sit 32 above the title,
 * and on the card poke 16 out of its top.
 */
const area =
  "@3xl:left-[calc((3.5rem+min(var(--container-info),36cqw)+100cqw-var(--cover-width))/2)] @3xl:w-(--cover-width)";

const stacked =
  "@max-3xl:order-first @max-3xl:mb-[calc(2rem-15.8cqw)] @max-3xl:w-[125cqw] @max-3xl:max-w-none @max-3xl:shrink-0 @max-3xl:self-center";

/*
 * The devices' soft shadow reaches past the card when stacked: it is cut at the card's sides
 * (10% of the image on each). The page's cover isn't, but the overlay's copy of it is
 * while it is still on the card (`--card-mix`, see paint.ts).
 */
const cut = {
  card: "@max-3xl:[clip-path:inset(0_10%)]",
  header: "@max-3xl:[clip-path:inset(0_calc(var(--card-mix,0)*10%))]",
} as const;

const placement = {
  card: "@max-3xl:mt-[calc(-3.5rem-15.8cqw)] @3xl:bottom-12 @3xl:[--cover-width:81.73cqw]",
  header:
    "@max-3xl:mt-[calc(-1rem-15.8cqw)] @3xl:bottom-12 @3xl:[--cover-width:81.73cqw]",
} as const;

type ProjectCoverProps = {
  project: Pick<Project, "slug" | "cover" | "coverAlt" | "coverClass">;
  variant: keyof typeof placement;
  priority?: boolean;
};

export function ProjectCover({ project, variant, priority = false }: ProjectCoverProps) {
  if (!project.cover) return null;

  return (
    <div
      {...overlayAnchor("cover")}
      className={cn(
        "pointer-events-none w-full @3xl:absolute @3xl:top-0 @3xl:my-auto @3xl:h-fit @3xl:max-w-none",
        area,
        stacked,
        placement[variant],
      )}
    >
      <PageImage
        src={project.cover}
        alt={project.coverAlt ?? ""}
        priority={priority}
        // The cover changes hands with the overlay's copy within one frame, both ways.
        decoding="sync"
        sizes="(min-width: 768px) 1100px, 125vw"
        className={cn("h-auto w-full", cut[variant], project.coverClass)}
      />
    </div>
  );
}
