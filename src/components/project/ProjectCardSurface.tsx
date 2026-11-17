import { overlayAnchor } from "./overlay/contract";

/**
 * The card's gradient layer. Grows slightly when the card (the `group`) is hovered;
 * the content on top stays put. Pure CSS: no JavaScript for a hover, and it is
 * skipped for people who ask for reduced motion. Once the card is clicked
 * (`data-opening`, set by ProjectCardLink) it eases back to its resting size.
 */
export function ProjectCardSurface() {
  return (
    <div
      aria-hidden
      {...overlayAnchor("surface")}
      className="bg-card-gradient rounded-card ease-snappy absolute inset-0 -z-10 transition-transform duration-(--duration-hover) group-data-[opening]:scale-100! group-data-[opening]:duration-(--duration-press) motion-safe:group-hover:scale-[1.025]"
    />
  );
}
