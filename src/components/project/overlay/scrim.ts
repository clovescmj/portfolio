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
 */
export function placeScrim(scrim: HTMLElement | null) {
  if (scrim && isPhone()) scrim.style.top = `calc(${window.scrollY}px - 12rem)`;
}
