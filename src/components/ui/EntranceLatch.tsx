"use client";

import { useEffect } from "react";

/**
 * Lets the page-load entrance (`animate-enter`, tokens.css) play once per page load,
 * and not again when you come back to the home from an inner page.
 *
 * A fresh load (first visit, reload) starts without `data-entered` on <html>, so the
 * entrance plays. Once every entrance animation has finished, this sets it; the home
 * mounting again after client-side navigation (e.g. back from a project opened by direct
 * link) then finds it set and skips the animation (see globals.css). It waits for the
 * animations themselves instead of a guessed time, so changing their duration or
 * stagger needs no change here.
 */
export function EntranceLatch() {
  useEffect(() => {
    const entrance = document
      .getAnimations()
      .filter((a) => a instanceof CSSAnimation && a.animationName === "enter");
    let cancelled = false;
    void Promise.allSettled(entrance.map((a) => a.finished)).then(() => {
      if (!cancelled) document.documentElement.setAttribute("data-entered", "");
    });
    return () => {
      cancelled = true;
    };
  }, []);
  return null;
}
