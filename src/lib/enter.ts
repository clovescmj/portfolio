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
