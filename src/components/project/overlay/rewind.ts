import { animate } from "motion/react";
import {
  prefersReducedMotion,
  REWIND_FADE_IN_DURATION,
  REWIND_FADE_OUT_DURATION,
} from "@/lib/motion";

/**
 * Brings a scrolled overlay page back to its top before it closes, without showing the
 * jump: the content fades out, jumps while unseen and fades back in as the frame starts to
 * shrink, so it still goes back into its card (or the hero). At the top, or with reduced
 * motion, there is nothing to hide. `others` are drawn outside the content (the project's
 * laptop copy) and fade with it. Says whether the page had to be brought back.
 */
export async function rewind(
  layer: HTMLElement,
  content: HTMLElement,
  ...others: HTMLElement[]
) {
  if (layer.scrollTop <= 0) return false;
  const still = prefersReducedMotion();
  const faded = [content, ...others];
  if (!still)
    await animate(
      faded,
      { opacity: 0 },
      { duration: REWIND_FADE_OUT_DURATION, ease: "easeInOut" },
    );
  layer.scrollTo({ top: 0, behavior: "instant" });
  if (!still)
    animate(
      faded,
      { opacity: 1 },
      { duration: REWIND_FADE_IN_DURATION, ease: "easeInOut" },
    );
  return true;
}
