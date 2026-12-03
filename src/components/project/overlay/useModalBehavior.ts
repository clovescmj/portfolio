"use client";

import { useEffect, type RefObject } from "react";

/**
 * What makes the overlay a real modal, independent of how it animates:
 *  - the page behind stops scrolling,
 *  - focus moves in, and can't reach the page behind (it is made `inert`),
 *  - Escape closes it (only the one on top),
 *  - on the way out, focus goes back to whatever opened it.
 */
export function useModalBehavior(
  dialog: RefObject<HTMLElement | null>,
  /** Elements that belong to the overlay (everything else in <body> is made inert). */
  ownParts: RefObject<readonly (HTMLElement | null)[]>,
  onClose: () => void,
) {
  useEffect(() => {
    const root = document.documentElement;
    const previousOverflow = root.style.overflow;
    root.style.overflow = "hidden";

    const opener =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;
    dialog.current?.focus({ preventScroll: true });

    const own = new Set(ownParts.current);
    const inerted: HTMLElement[] = [];
    for (const el of Array.from(document.body.children)) {
      // Skip the overlay itself, scripts, and framework-injected custom elements
      // (e.g. the dev tools portal).
      if (!(el instanceof HTMLElement) || own.has(el)) continue;
      if (el.tagName === "SCRIPT" || el.tagName.includes("-") || el.inert) continue;
      el.inert = true;
      inerted.push(el);
    }

    return () => {
      root.style.overflow = previousOverflow;
      for (const el of inerted) el.inert = false;
      if (opener?.isConnected) opener.focus({ preventScroll: true });
    };
  }, [dialog, ownParts]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      // Under another overlay (it makes this one inert), the key is that one's.
      if (event.key === "Escape" && !dialog.current?.inert) onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [dialog, onClose]);
}
