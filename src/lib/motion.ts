/**
 * Motion tokens for the animations driven from JavaScript (the overlays). The CSS ones
 * are in tokens.css. Times are in seconds, as Motion takes them.
 */
export const OVERLAY_OPEN_DURATION = 0.7;
/** Leaving is shorter than arriving: people want to see it finish. */
export const OVERLAY_CLOSE_DURATION = 0.5;
/** Clearly slow start (11% done at 30% of the time), fast middle, long soft landing. */
export const OVERLAY_EASE = [0.7, 0, 0.15, 1] as const;

/** A scrolled overlay rewinds before it closes (see `rewind`): fade out, then back in. */
export const REWIND_FADE_OUT_DURATION = 0.3;
export const REWIND_FADE_IN_DURATION = 0.6;
/** The shrink after a rewind: unhurried too, and longer than the fade back in. */
export const REWOUND_CLOSE_DURATION = 0.8;

export const prefersReducedMotion = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Phones: below Tailwind's `md`. */
export const isPhone = () => window.matchMedia("(width < 48rem)").matches;

/**
 * On phones a card expands as in the App Store, and About comes up as a sheet (both timed
 * from recordings of iOS): a spring with no bounce, there in about 0.3s both ways.
 */
export const PHONE_CARD_SPRING = {
  type: "spring",
  visualDuration: 0.3,
  bounce: 0,
  // Done once within 1%: the unseen tail would only hold the screen.
  restDelta: 0.01,
  restSpeed: 0.1,
} as const;
