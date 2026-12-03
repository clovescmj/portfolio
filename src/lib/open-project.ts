import { useSyncExternalStore } from "react";

/**
 * What a click on a project card leaves behind, for the card and for the overlay that
 * grows out of it, instead of passing the news around through DOM attributes.
 *
 * - `card`: the card that was clicked. The same project can be listed more than once, so
 *   the overlay can't find "its" card by slug alone. Kept after the overlay closes so a
 *   re-run of its effect (React Strict Mode in dev) finds the same card.
 * - `resting`: the card held from the click until the pointer leaves it (so it doesn't
 *   spring back under the opening page): at its resting size where it hovers, at its
 *   pressed size on phones, where the overlay lets it go.
 *
 * Client-only state: it is only written from event handlers, and every hook reads a
 * constant on the server.
 */
type State = {
  card: HTMLElement | null;
  resting: HTMLElement | null;
};

let state: State = { card: null, resting: null };
const listeners = new Set<() => void>();

function update(patch: Partial<State>) {
  const next = { ...state, ...patch };
  if (next.card === state.card && next.resting === state.resting) return;
  state = next;
  listeners.forEach((listener) => listener());
}

const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => void listeners.delete(listener);
};

export const projectOpening = {
  /** A card was clicked: it goes to its resting size. */
  begin: (card: HTMLElement) => update({ card, resting: card }),
  /** The pointer left the card: it may show its hover again. */
  release: (card: HTMLElement) => {
    if (state.resting === card) update({ resting: null });
  },
  /** Current state (read-only; for hooks, tests and one-off reads). */
  snapshot: (): Readonly<State> => state,
  /** The card that was clicked, if it is still on the page. */
  clickedCard: () => (state.card?.isConnected ? state.card : null),
};

/** Whether `card` (a card element, or null before it is mounted) is being held at its resting size. */
export function useIsResting(card: HTMLElement | null): boolean {
  return useSyncExternalStore(
    subscribe,
    () => card !== null && state.resting === card,
    () => false,
  );
}
