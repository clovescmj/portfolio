import type { CSSProperties } from "react";

/** Stagger between neighbouring items of the page-load entrance (ms). */
const STEP_MS = 90;

/**
 * Delay for the nth item of the entrance (`motion-safe:animate-enter`, tokens.css):
 * `<h1 className="motion-safe:animate-enter" style={enterDelay(0)}>`.
 */
export const enterDelay = (step: number): CSSProperties => ({
  animationDelay: `${step * STEP_MS}ms`,
});

/** The sections of a long page come in one after the other each time it is opened. */
export const sectionEnter = "motion-safe:animate-section";

/**
 * Their delay (the same steps as `enterDelay`). Where the page has to arrive first (the About
 * overlay), `--enter-wait` holds the whole sequence back.
 */
export const sectionDelay = (step: number): CSSProperties => ({
  animationDelay: `calc(var(--enter-wait, 0ms) + ${step * STEP_MS}ms)`,
});
