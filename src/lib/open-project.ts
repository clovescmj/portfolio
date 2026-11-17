import { useSyncExternalStore } from "react";

/**
 * The one place that knows "a project is being opened / is open over the home".
 * The card that was clicked, the overlay that grows out of it and the navbar that has
 * to get out of the way all read and write it here, instead of passing the news around
 * through DOM attributes, a module global and window events.
 *
 * - `phase`: `idle` → `opening` (a card was clicked) → `open` (the overlay is mounted)
 *   → `idle` (it unmounted).
 * - `card`: the card that was clicked. The same project can be listed more than once, so
 *   the overlay can't find "its" card by slug alone. Kept after the overlay closes so a
 *   re-run of its effect (React Strict Mode in dev) finds the same card.
 * - `resting`: the card held at its resting size, i.e. not showing its hover, from the
 *   click until the pointer leaves it (so it doesn't spring back under the opening page).
 *
 * Client-only state: it is only written from event handlers and effects, and every hook
 * reads a constant on the server.
 */
export type ProjectPhase = "idle" | "opening" | "open";

type State = {
  phase: ProjectPhase;
  card: HTMLElement | null;
  resting: HTMLElement | null;
};

let state: State = { phase: "idle", card: null, resting: null };
const listeners = new Set<() => void>();

function update(patch: Partial<State>) {
  const next = { ...state, ...patch };
  if (
    next.phase === state.phase &&
    next.card === state.card &&
    next.resting === state.resting
  )
    return;
  state = next;
  listeners.forEach((listener) => listener());
}

const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => void listeners.delete(listener);
};

export const projectOpening = {
  /** A card was clicked: the navbar starts leaving, the card goes to its resting size. */
  begin: (card: HTMLElement) => update({ phase: "opening", card, resting: card }),
  /** The overlay mounted. */
  opened: () => update({ phase: "open" }),
  /** The overlay unmounted. */
  closed: () => update({ phase: "idle" }),
  /** The pointer left the card: it may show its hover again. */
  release: (card: HTMLElement) => {
    if (state.resting === card) update({ resting: null });
  },
  /** Current state (read-only; for hooks, tests and one-off reads). */
  snapshot: (): Readonly<State> => state,
  /** The card that was clicked, if it is still on the page. */
  clickedCard: () => (state.card?.isConnected ? state.card : null),
};

export function useProjectPhase(): ProjectPhase {
  return useSyncExternalStore(
    subscribe,
    () => state.phase,
    () => "idle" as const,
  );
}

/** Whether `card` (a card element, or null before it is mounted) is being held at its resting size. */
export function useIsResting(card: HTMLElement | null): boolean {
  return useSyncExternalStore(
    subscribe,
    () => card !== null && state.resting === card,
    () => false,
  );
}
