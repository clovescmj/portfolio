import { anchorSelector } from "./contract";

/**
 * Geometry of the card → page frame. Everything here is plain data in, plain
 * data out (apart from `measureGeometry`, which reads the DOM once), so the
 * animation maths can be tested without a browser.
 */

export const CARD_RADIUS = 24;

/** Tuning, in one place. Progress runs 0 (card) → 1 (full window). */
export const TUNING = {
  /** How dark the page behind gets when fully open. */
  scrimOpacity: 0.45,
  /** The back button fades in between these progress values. */
  backFade: [0.3, 0.65] as const,
  /** The back button can't be clicked before this. */
  backInteractiveAt: 0.6,
  /** Shadow fades out as the frame covers this share of the window → all of it. */
  shadowFade: [0.88, 1] as const,
  /** Shadow fades in over this much of the opening. */
  shadowRiseUntil: 0.25,
  /** The frame eases from the card's current size to its rest size over this much of the opening. */
  settleUntil: 0.25,
  /** What the page shows under its hero fades in from this progress on, rising this far. */
  belowFrom: 0.3,
  belowRise: 32,
  /** Corners only straighten between these coverage values (the last pixels). */
  cornersStraighten: [0.985, 1] as const,
} as const;

export type Rect = { left: number; top: number; width: number; height: number };

/** The card's rectangle as distances from the window's edges. */
export type Insets = { top: number; right: number; bottom: number; left: number };

export type Geometry = Insets & {
  /**
   * Where the card is at this very moment, if it is not at rest (a hovered card
   * is a little bigger). The frame starts there and eases down to the rest size
   * (`Insets` above) while it begins to grow, so the card never snaps.
   */
  from: Insets;
  /**
   * Set when the card is shrunk under a finger (phones): by how much, and about which
   * point. Its contents start that small too and grow back as `from` eases to rest.
   */
  press?: { scale: number; x: number; y: number };
  /** Shift that puts the page's title exactly over the card's title. */
  dx: number;
  dy: number;
  cover: {
    /** Extra shift (beyond dx, dy) and scale that put the page's laptop over the card's. */
    ex: number;
    ey: number;
    scale: number;
    /** The page laptop's untouched box. */
    natural: Rect;
    /** The card laptop's box as the browser paints it (snapped to device pixels). */
    target: Rect;
  } | null;
};

/** What the page needs to know to lay the card's gradient over its header. */
export type CardAnchor = { offset: number; height: number };

export type Viewport = { width: number; height: number };

export type Frame = {
  /** Fully open: plain layout, nothing transformed or clipped. */
  settled: boolean;
  scrimOpacity: number;
  /** Translation of the page content, and its scale (about the window's corner). */
  content: { x: number; y: number; scale?: number };
  /** Transform of the laptop copy. */
  cover: { x: number; y: number; scale: number };
  /** The visible frame, in window coordinates. */
  clip: { x: number; y: number; width: number; height: number; radius: number };
  shadowOpacity: number;
  back: { opacity: number; interactive: boolean };
  cardMix: number;
  cardExtent: number;
  /** What sits under the page's hero (`below` anchors); null at rest. */
  below: { opacity: number; y: number } | null;
};

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const ramp = (v: number, [from, to]: readonly [number, number]) =>
  clamp01((v - from) / (to - from));
const smoothstep = (t: number) => t * t * (3 - 2 * t);

/** Pixel-snap to what the browser paints (it floors on high-density screens). */
export function snapToDevicePixel(value: number, dpr: number) {
  return (dpr > 1 ? Math.floor(value * dpr + 1e-6) : Math.round(value)) / dpr;
}

/** Everything that depends on `progress`, computed without touching the DOM. */
export function frameAt(progress: number, g: Geometry | null, view: Viewport): Frame {
  if (!g || progress >= 1) {
    return {
      settled: true,
      scrimOpacity: TUNING.scrimOpacity * clamp01(progress),
      content: { x: 0, y: 0 },
      cover: { x: 0, y: 0, scale: 1 },
      clip: { x: 0, y: 0, width: view.width, height: view.height, radius: 0 },
      shadowOpacity: 0,
      back: { opacity: 1, interactive: true },
      cardMix: 0,
      cardExtent: 0,
      below: null,
    };
  }

  const k = 1 - progress;
  const settle = smoothstep(clamp01(progress / TUNING.settleUntil));
  const mix = (a: number, b: number) => a + (b - a) * settle;
  const left = mix(g.from.left, g.left);
  const top = mix(g.from.top, g.top);
  const right = mix(g.from.right, g.right);
  const bottom = mix(g.from.bottom, g.bottom);
  const x = left * k;
  const y = top * k;
  const width = view.width - right * k - x;
  const height = view.height - bottom * k - y;

  // How much of the window the frame covers: drives corners and shadow.
  const coverage = Math.min(width / view.width, height / view.height);
  const straighten = ramp(coverage, TUNING.cornersStraighten);
  const radius = Math.min(CARD_RADIUS * (1 - straighten), width / 2, height / 2);
  const rise = smoothstep(clamp01(progress / TUNING.shadowRiseUntil));

  const content: Frame["content"] = { x: g.dx * k, y: g.dy * k };
  const laptop = g.cover
    ? {
        x: (g.dx + g.cover.ex) * k,
        y: (g.dy + g.cover.ey) * k,
        scale: 1 + (g.cover.scale - 1) * k,
      }
    : { x: 0, y: 0, scale: 1 };
  if (g.press) {
    // Shrink both about the pressed card's centre, easing out with the rest of the press.
    const s = mix(g.press.scale, 1);
    const { x: cx, y: cy } = g.press;
    content.scale = s;
    content.x = cx * (1 - s) + s * content.x;
    content.y = cy * (1 - s) + s * content.y;
    if (g.cover) {
      // The laptop scales about its own corner, not the window's.
      laptop.x = (cx - g.cover.natural.left) * (1 - s) + s * laptop.x;
      laptop.y = (cy - g.cover.natural.top) * (1 - s) + s * laptop.y;
      laptop.scale *= s;
    }
  }

  return {
    settled: false,
    scrimOpacity: progress * TUNING.scrimOpacity,
    content,
    cover: laptop,
    clip: { x, y, width, height, radius },
    shadowOpacity: (1 - ramp(coverage, TUNING.shadowFade)) * rise,
    back: {
      opacity: ramp(progress, TUNING.backFade),
      interactive: progress >= TUNING.backInteractiveAt,
    },
    cardMix: k,
    // The frame's bottom edge minus the card area's bottom edge, on the page.
    cardExtent: Math.max(0, progress * (g.bottom + g.dy)) + 2,
    below: {
      opacity: ramp(progress, [TUNING.belowFrom, 1]),
      y: k * TUNING.belowRise,
    },
  };
}

/**
 * Measures the home card and the (already laid out) page, once, before the
 * animation. Returns null when something to pair up isn't there; the cover is only
 * paired when both sides have one (an article has none).
 */
export function measureGeometry(
  card: HTMLElement,
  page: HTMLElement,
  /** Height of the box the frame is clipped in, when it isn't the document's. */
  viewHeight?: number,
): { geometry: Geometry; anchor: CardAnchor } | null {
  const find = (root: HTMLElement, name: Parameters<typeof anchorSelector>[0]) =>
    root.querySelector<HTMLElement>(anchorSelector(name));

  const surface = find(card, "surface");
  const cardTitle = find(card, "title");
  const pageTitle = find(page, "title");
  const cardCover = find(card, "cover")?.querySelector("img");
  const pageCover = find(page, "cover")?.querySelector("img");
  if (!surface || !cardTitle || !pageTitle) return null;

  const shown = surface.getBoundingClientRect();
  // A pressed card is measured at its full size; `press` brings the shrinking back.
  const pressed = parseFloat(getComputedStyle(card).scale) || 1;
  let press: Geometry["press"];
  if (pressed !== 1) {
    const box = card.getBoundingClientRect();
    press = {
      scale: pressed,
      x: box.left + box.width / 2,
      y: box.top + box.height / 2,
    };
    card.style.transition = "none";
    card.style.scale = "1";
  }
  const atRest = surface.getBoundingClientRect();
  // A hovered card is scaled about its centre; undo that to get its rest rectangle.
  const scale = parseFloat(getComputedStyle(surface).scale) || 1;
  const cx = atRest.left + atRest.width / 2;
  const cy = atRest.top + atRest.height / 2;
  const rect = {
    left: cx - atRest.width / scale / 2,
    right: cx + atRest.width / scale / 2,
    top: cy - atRest.height / scale / 2,
    bottom: cy + atRest.height / scale / 2,
    height: atRest.height / scale,
  };
  const from = cardTitle.getBoundingClientRect();
  const to = pageTitle.getBoundingClientRect();
  const dx = from.left - to.left;
  const dy = from.top - to.top;
  const { clientWidth } = document.documentElement;
  const clientHeight = viewHeight ?? document.documentElement.clientHeight;

  const cover = cardCover && pageCover ? pairCovers(cardCover, pageCover, dx, dy) : null;
  if (press) {
    card.style.scale = "";
    // Read once so the size is back before transitions are.
    void card.offsetWidth;
    card.style.transition = "";
  }

  return {
    geometry: {
      press,
      from: {
        top: shown.top,
        left: shown.left,
        right: clientWidth - shown.right,
        bottom: clientHeight - shown.bottom,
      },
      top: rect.top,
      left: rect.left,
      right: clientWidth - rect.right,
      bottom: clientHeight - rect.bottom,
      dx,
      dy,
      cover,
    },
    anchor: {
      offset: to.top - page.getBoundingClientRect().top - (from.top - rect.top),
      height: rect.height,
    },
  };
}

/** How the page's laptop is laid over the card's. */
function pairCovers(
  cardCover: Element,
  pageCover: Element,
  dx: number,
  dy: number,
): NonNullable<Geometry["cover"]> {
  const pc = pageCover.getBoundingClientRect();
  const raw = cardCover.getBoundingClientRect();
  const dpr = window.devicePixelRatio || 1;
  const snap = (v: number) => snapToDevicePixel(v, dpr);
  const target: Rect = {
    left: snap(raw.left),
    top: snap(raw.top),
    width: snap(raw.right) - snap(raw.left),
    height: snap(raw.bottom) - snap(raw.top),
  };
  return {
    ex: target.left - pc.left - dx,
    ey: target.top - pc.top - dy,
    scale: target.width / pc.width,
    natural: { left: pc.left, top: pc.top, width: pc.width, height: pc.height },
    target,
  };
}
