import { describe, expect, it } from "vitest";
import { CARD_RADIUS, frameAt, snapToDevicePixel, type Geometry } from "./geometry";

const view = { width: 1440, height: 900 };
const g: Geometry = {
  from: { top: 300, left: 64, right: 64, bottom: 166 },
  top: 300,
  left: 64,
  right: 64,
  bottom: 166,
  dx: 56,
  dy: 40,
  cover: {
    ex: 10,
    ey: -20,
    scale: 0.9,
    natural: { left: 0, top: 0, width: 100, height: 100 },
    target: { left: 0, top: 0, width: 90, height: 90 },
  },
};

describe("frameAt", () => {
  it("starts as small as a pressed card, contents included", () => {
    const f = frameAt(0, { ...g, press: { scale: 0.5, x: 100, y: 200 } }, view);
    // The card's title shift (56, 40), halved about (100, 200).
    expect(f.content).toEqual({ x: 78, y: 120, scale: 0.5 });
    expect(f.cover.scale).toBeCloseTo(0.45);
  });

  it("grows a card without a cover like any other", () => {
    const f = frameAt(0, { ...g, cover: null }, view);
    expect(f.clip).toMatchObject({ x: 64, y: 300, width: 1312, height: 434 });
    expect(f.cover).toEqual({ x: 0, y: 0, scale: 1 });
  });

  it("starts as exactly the card's rectangle", () => {
    const f = frameAt(0, g, view);
    expect(f.settled).toBe(false);
    expect(f.clip).toMatchObject({ x: 64, y: 300, width: 1312, height: 434 });
    expect(f.content).toEqual({ x: 56, y: 40 });
    expect(f.cover.scale).toBeCloseTo(0.9);
    expect(f.scrimOpacity).toBe(0);
    expect(f.cardMix).toBe(1);
  });

  it("ends as the plain page: nothing clipped, shifted or tinted", () => {
    const f = frameAt(1, g, view);
    expect(f.settled).toBe(true);
    expect(f.clip).toMatchObject({ x: 0, y: 0, width: 1440, height: 900 });
    expect(f.content).toEqual({ x: 0, y: 0 });
    expect(f.cardMix).toBe(0);
    expect(f.shadowOpacity).toBe(0);
  });

  it("without a measured card it is simply open", () => {
    expect(frameAt(0, null, view).settled).toBe(true);
  });

  it("grows monotonically", () => {
    let prev = frameAt(0, g, view).clip;
    for (let p = 0.05; p < 1; p += 0.05) {
      const { clip } = frameAt(p, g, view);
      expect(clip.width).toBeGreaterThanOrEqual(prev.width);
      expect(clip.height).toBeGreaterThanOrEqual(prev.height);
      prev = clip;
    }
  });

  it("keeps the corners round until the last pixels before the window edge", () => {
    expect(frameAt(0, g, view).clip.radius).toBe(CARD_RADIUS);
    expect(frameAt(0.7, g, view).clip.radius).toBe(CARD_RADIUS);
    expect(frameAt(0.999, g, view).clip.radius).toBeLessThan(CARD_RADIUS);
  });

  it("never lets the shadow pop in or out", () => {
    expect(frameAt(0, g, view).shadowOpacity).toBe(0);
    expect(frameAt(0.5, g, view).shadowOpacity).toBeGreaterThan(0);
    expect(frameAt(0.999, g, view).shadowOpacity).toBeLessThan(0.05);
  });

  it("only makes the back button usable once the frame has opened up", () => {
    expect(frameAt(0.1, g, view).back).toEqual({ opacity: 0, interactive: false });
    expect(frameAt(0.9, g, view).back).toEqual({ opacity: 1, interactive: true });
  });
});

describe("a hovered card", () => {
  const hovered: Geometry = {
    ...g,
    from: { top: 290, left: 54, right: 54, bottom: 156 },
  };

  it("starts from the size it has now, and eases to its rest size as it grows", () => {
    expect(frameAt(0, hovered, view).clip).toMatchObject({ x: 54, y: 290, width: 1332 });
    expect(frameAt(0, hovered, view).clip.width).toBeGreaterThan(
      frameAt(0, g, view).clip.width,
    );
    const late = frameAt(0.3, hovered, view).clip;
    expect(late.x).toBeCloseTo(frameAt(0.3, g, view).clip.x, 5);
  });
});

describe("snapToDevicePixel", () => {
  it("rounds on standard screens and floors on high-density ones", () => {
    expect(snapToDevicePixel(10.6, 1)).toBe(11);
    expect(snapToDevicePixel(247.359, 2)).toBe(247);
    expect(snapToDevicePixel(247.5, 2)).toBe(247.5);
  });
});
