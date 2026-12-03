/**
 * Stops the page from scrolling while any overlay is open. Two can be open at once (About
 * over a case) and leave in any order, even together, so the lock is counted: only the last
 * one out puts the scroll back.
 */
let holders = 0;
let previousOverflow = "";

/** Takes the lock on `root`; the returned function gives it back (once). */
export function lockScroll(root: HTMLElement): () => void {
  if (holders === 0) previousOverflow = root.style.overflow;
  holders += 1;
  root.style.overflow = "hidden";

  let held = true;
  return () => {
    if (!held) return;
    held = false;
    holders -= 1;
    if (holders === 0) root.style.overflow = previousOverflow;
  };
}
