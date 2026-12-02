/**
 * The contract between the overlays (project and About) and the components they animate.
 *
 * An overlay never looks for tags, classes or aria-labels; it looks for these
 * anchors. A component that should take part in the card → page animation says
 * so with `{...overlayAnchor("title")}`, so restyling or re-tagging it can't
 * silently break the animation.
 *
 * Both the home card and the project page render the same anchors; the overlay
 * pairs them up (card title ↔ page title, card cover ↔ page cover).
 */
export type AnchorName =
  /** The project title. Card and page titles are lined up at the start. */
  | "title"
  /** The laptop cover (a wrapper around the `<img>`). */
  | "cover"
  /** The card's gradient surface: the rectangle the page grows out of. */
  | "surface"
  /** The page's back control. Hidden while the frame is still card-sized. */
  | "back"
  /** The About page's hero, lined up with the home's at the start (see AboutOverlay). */
  | "hero"
  /** The hero's links, which the About page fades out. */
  | "actions"
  /** What a page shows under its hero: it fades and rises in as the frame opens. */
  | "below"
  /** The room a hero's portrait takes; the About page grows it from the home's. */
  | "portrait";

export const overlayAnchor = (name: AnchorName) => ({ "data-overlay": name }) as const;
export const anchorSelector = (name: AnchorName) => `[data-overlay="${name}"]`;

/** The home card that a project grows out of. */
export const cardSelector = (slug: string) => `[data-project-card="${slug}"]`;

/**
 * CSS custom properties the overlay writes on the page and the header reads
 * (ProjectHeader's `before:` layer, `bg-card-over-hero` in tokens.css). They
 * make the header lay the card's own gradient over itself while the frame is
 * animating. Keep the names in sync with those two files.
 */
export const cssVar = {
  /** Where the card sits on the page, from the top of the header (px). */
  cardOffset: "--card-offset",
  /** Card height (px). */
  cardHeight: "--card-h",
  /** 1 while the frame is card-sized → 0 once it is the page (opacity of that layer). */
  cardMix: "--card-mix",
  /** How far the frame reaches below the card's area, so that layer extends as far (px). */
  cardExtent: "--card-ext",
} as const;
