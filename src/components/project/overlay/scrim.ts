import { isPhone } from "@/lib/motion";
import { cn } from "@/lib/cn";

/**
 * The dimmed layer behind an overlay. On phones it is laid on the page (`placeScrim`), not
 * fixed to the window: iOS Safari fills its status bar with the background of whatever is
 * fixed at the top, which would turn it solid black.
 */
export const scrimClass = cn(
  "bg-scrim fixed inset-0 opacity-0",
  "max-md:absolute max-md:bottom-auto max-md:h-[calc(100lvh+24rem)]",
);

/**
 * Phones: puts the scrim over the part of the page in view, with 12rem to spare above
 * and below for what shows behind the browser's own bars. The scroll is locked meanwhile.
 * Wider than a phone (it may have been turned since), the scrim goes back to the window.
 */
export function placeScrim(scrim: HTMLElement | null) {
  if (scrim) scrim.style.top = isPhone() ? `calc(${window.scrollY}px - 12rem)` : "";
}
