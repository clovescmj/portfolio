import { anchorSelector, cssVar } from "./contract";
import type { Frame, Rect } from "./geometry";

/** The elements a frame is written to. They belong to an overlay (ProjectOverlay or AboutOverlay). */
export type OverlayParts = {
  scrim: HTMLElement;
  shadow: HTMLElement;
  layer: HTMLElement;
  /** The page content wrapper (translated, and carries the CSS variables). */
  content: HTMLElement;
  /** The page's own laptop wrapper, hidden while the copy stands in for it. */
  cover: HTMLElement | null;
  /** The laptop copy, drawn above the clip so it can stick out of the card. */
  copy: HTMLElement | null;
  back: HTMLElement | null;
};

/**
 * Writes a frame to the DOM. Styles go straight to elements (not through React
 * state) so the first frame is already in the card's state, with no flash, and
 * 60 updates a second cost no renders.
 */
export function paintFrame(frame: Frame, p: OverlayParts) {
  p.scrim.style.opacity = String(frame.scrimOpacity);
  const { content, copy, cover, back } = p;
  if (back) {
    // The back button starts just above the card's top edge, where a sliver of it
    // would peek out, so it fades in once the frame has opened up.
    back.style.opacity = frame.settled ? "" : String(frame.back.opacity);
    back.style.pointerEvents = frame.settled || frame.back.interactive ? "" : "none";
  }
  content.style.setProperty(cssVar.cardMix, String(frame.cardMix));
  content.style.setProperty(cssVar.cardExtent, `${frame.cardExtent}px`);
  for (const below of content.querySelectorAll<HTMLElement>(anchorSelector("below"))) {
    below.style.opacity = frame.below === null ? "" : String(frame.below.opacity);
    below.style.transform = frame.below === null ? "" : `translateY(${frame.below.y}px)`;
  }

  // Lets the page drop its sideways clip while it is shifted (ProjectView).
  content.toggleAttribute("data-growing", !frame.settled);

  if (frame.settled) {
    // Plain layout, no transforms: a lingering transform or will-change makes the
    // text rasterise in its own layer and look soft.
    p.shadow.style.opacity = "0";
    p.layer.style.clipPath = "none";
    content.style.transform = "none";
    content.style.willChange = "auto";
    if (copy) copy.style.display = "none";
    if (cover) cover.style.visibility = "";
    return;
  }

  content.style.willChange = "transform";
  content.style.transformOrigin = "0 0";
  content.style.transform = `translate(${frame.content.x}px, ${frame.content.y}px) scale(${frame.content.scale ?? 1})`;
  if (copy) {
    copy.style.display = "block";
    // The phone's covers are cut at the card's sides (ProjectCover): the copy follows.
    copy.style.setProperty(cssVar.cardMix, String(frame.cardMix));
    copy.style.transform = `translate(${frame.cover.x}px, ${frame.cover.y}px) scale(${frame.cover.scale})`;
  }
  if (cover) cover.style.visibility = "hidden";

  const { x, y, width, height, radius } = frame.clip;
  // The layer's own height: in iOS Safari it is taller than the document's client height
  // (it reaches behind the toolbar), and the clip is measured from the layer's bottom.
  const vw = document.documentElement.clientWidth;
  const vh = p.layer.offsetHeight;
  p.layer.style.clipPath = `inset(${y}px ${vw - x - width}px ${vh - y - height}px ${x}px round ${radius}px)`;

  // The shadow is its own element, since the clip would cut one on the frame.
  const s = p.shadow.style;
  s.left = `${x}px`;
  s.top = `${y}px`;
  s.width = `${width}px`;
  s.height = `${height}px`;
  s.borderRadius = `${radius}px`;
  s.opacity = String(frame.shadowOpacity);
}

/** Sets the copy to a box in the layout (no transform), so it paints the same pixels as the card's. */
export function placeCopy(copy: HTMLElement, box: Rect) {
  copy.style.transform = "none";
  copy.style.left = `${box.left}px`;
  copy.style.top = `${box.top}px`;
  copy.style.width = `${box.width}px`;
  copy.style.height = `${box.height}px`;
}

/** Takes the overlay's elements out of sight without unmounting them. */
export function hideAll(elements: readonly (HTMLElement | null)[]) {
  for (const el of elements) if (el) el.style.visibility = "hidden";
}
