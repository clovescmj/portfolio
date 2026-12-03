import { anchorSelector } from "@/components/project/overlay/contract";
import {
  frameAt,
  type Frame,
  type Geometry,
  type Viewport,
} from "@/components/project/overlay/geometry";

/** How far around the hero's text and portrait the frame starts. */
const ROOM = 32;

type Box = { left: number; top: number; width: number; height: number };
/** A portrait's room and the photo's zoom in it (`--zoom`, see Hero). */
type Portrait = Box & { zoom: number };

/** The portrait's two places, each measured from its own hero. */
export type HeroGeometry = Geometry & {
  /** The home hero's opacity: the scroll effect fades it as it leaves the window. */
  fade: number;
  portrait: { from: Portrait; to: Portrait } | null;
};

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const mix = (a: number, b: number, t: number) => a + (b - a) * t;

function layoutPosition(el: HTMLElement) {
  let left = 0;
  let top = 0;
  for (
    let node: HTMLElement | null = el;
    node;
    node = node.offsetParent as HTMLElement | null
  ) {
    left += node.offsetLeft;
    top += node.offsetTop;
  }
  return { left, top };
}

/** Where a hero's portrait sits inside it. */
function portraitIn(hero: HTMLElement): Portrait | null {
  const el = hero.querySelector<HTMLElement>(anchorSelector("portrait"));
  if (!el) return null;
  // Layout offsets, not painted boxes: the entrance animation may still be moving it.
  const from = layoutPosition(hero);
  const at = layoutPosition(el);
  const left = at.left - from.left;
  const top = at.top - from.top;
  const zoom = parseFloat(getComputedStyle(el).getPropertyValue("--zoom")) || 1;
  return { left, top, width: el.offsetWidth, height: el.offsetHeight, zoom };
}

/**
 * The frame around the home's hero, and the shift that puts the page's hero over it.
 * Null when less than half of the home's hero is in the window: there is nothing to grow from.
 */
export function measureHero(home: HTMLElement, page: HTMLElement): HeroGeometry | null {
  const { clientWidth: width, clientHeight: height } = document.documentElement;
  const from = home.getBoundingClientRect();
  const shown = Math.min(from.bottom, height) - Math.max(from.top, 0);
  if (shown < Math.min(from.height, height) / 2) return null;

  const to = page.getBoundingClientRect();
  const was = portraitIn(home);
  const is = portraitIn(page);
  // The hero's section runs edge to edge; its content is what sits inside the gutters.
  const box = home.firstElementChild;
  const gutter = box ? parseFloat(getComputedStyle(box).paddingLeft) : 0;
  const content = box?.getBoundingClientRect() ?? from;
  // On a phone the portrait sits above the hero's own box: the frame has to take it in.
  const above = Math.min(0, was?.top ?? 0);
  const insets = {
    top: Math.max(0, from.top + above - ROOM),
    left: Math.max(0, content.left + gutter - ROOM),
    right: Math.max(0, width - content.right + gutter - ROOM),
    bottom: Math.max(0, height - from.bottom - ROOM),
  };
  return {
    ...insets,
    from: insets,
    dx: from.left - to.left,
    dy: from.top - to.top,
    portrait: was && is ? { from: was, to: is } : null,
    fade: parseFloat(getComputedStyle(home).opacity),
    // The portrait is carried across on its own (`portrait` above), not as a cover.
    cover: null,
  };
}

/**
 * A project's frame (`frameAt`) plus what is particular to the About page. The frame
 * keeps the page's own background; the hero's links give way as the frame opens, and the
 * portrait changes size in step with it. The page's hero starts as faded as the home's,
 * so neither end of the animation pops. `null` means at rest.
 */
export function aboutFrame(
  progress: number,
  geometry: HeroGeometry | null,
  view: Viewport,
): {
  frame: Frame;
  actions: number | null;
  hero: number | null;
  /** Relative to the room the portrait takes on the page. */
  portrait: Portrait | null;
} {
  const frame = frameAt(progress, geometry, view);
  if (!geometry || progress >= 1) {
    return { frame, actions: null, hero: null, portrait: null };
  }
  const photo = geometry.portrait;
  return {
    frame,
    portrait: photo && {
      left: mix(photo.from.left - photo.to.left, 0, progress),
      top: mix(photo.from.top - photo.to.top, 0, progress),
      width: mix(photo.from.width, photo.to.width, progress),
      height: mix(photo.from.height, photo.to.height, progress),
      zoom: mix(photo.from.zoom, photo.to.zoom, progress),
    },
    actions: 1 - clamp01(progress / 0.6),
    hero: mix(geometry.fade, 1, progress),
  };
}
