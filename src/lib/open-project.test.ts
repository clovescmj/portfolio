import { describe, expect, it } from "vitest";
import { projectOpening } from "./open-project";

// A stand-in for a card element: the store only compares identity and reads `isConnected`.
const fakeCard = (connected = true) =>
  ({ isConnected: connected }) as unknown as HTMLElement;

describe("open-project store", () => {
  it("goes idle → opening → open → idle", () => {
    const card = fakeCard();
    projectOpening.closed();
    expect(projectOpening.snapshot().phase).toBe("idle");
    projectOpening.begin(card);
    expect(projectOpening.snapshot().phase).toBe("opening");
    projectOpening.opened();
    expect(projectOpening.snapshot().phase).toBe("open");
    projectOpening.closed();
    expect(projectOpening.snapshot().phase).toBe("idle");
  });

  it("remembers which card was clicked, and still finds it after the project closed", () => {
    const first = fakeCard();
    const second = fakeCard();
    projectOpening.begin(second);
    projectOpening.opened();
    expect(projectOpening.clickedCard()).toBe(second);
    expect(projectOpening.clickedCard()).not.toBe(first);

    // The overlay's effect can re-run (Strict Mode): it must find the same card again.
    projectOpening.closed();
    expect(projectOpening.clickedCard()).toBe(second);
  });

  it("forgets a card that is no longer on the page", () => {
    projectOpening.begin(fakeCard(false));
    expect(projectOpening.clickedCard()).toBeNull();
  });

  it("holds the clicked card at rest until the pointer leaves that card", () => {
    const held = fakeCard();
    const other = fakeCard();
    projectOpening.begin(held);
    expect(projectOpening.snapshot().resting).toBe(held);

    projectOpening.release(other); // another card's pointer-leave changes nothing
    expect(projectOpening.snapshot().resting).toBe(held);

    projectOpening.release(held);
    expect(projectOpening.snapshot().resting).toBeNull();
    // Letting go of hover does not forget which card opened.
    expect(projectOpening.clickedCard()).toBe(held);
  });
});
