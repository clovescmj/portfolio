import { describe, expect, it } from "vitest";
import { lockScroll } from "./scrollLock";

const fakeRoot = (overflow = "") => ({ style: { overflow } }) as HTMLElement;

describe("lockScroll", () => {
  it("restores the scroll in whatever order two overlays leave", () => {
    for (const firstOut of [0, 1]) {
      const root = fakeRoot();
      const releases = [lockScroll(root), lockScroll(root)];
      releases[firstOut]!();
      expect(root.style.overflow).toBe("hidden");
      releases[1 - firstOut]!();
      expect(root.style.overflow).toBe("");
    }
  });

  it("ignores a second release and puts back what was there", () => {
    const root = fakeRoot("clip");
    const first = lockScroll(root);
    const second = lockScroll(root);
    first();
    first();
    expect(root.style.overflow).toBe("hidden");
    second();
    expect(root.style.overflow).toBe("clip");
  });
});
