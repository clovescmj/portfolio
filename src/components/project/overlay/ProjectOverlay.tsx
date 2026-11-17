"use client";

import { animate } from "motion/react";
import { useRouter } from "next/navigation";
import { useCallback, useLayoutEffect, useRef } from "react";
import { projectOpening } from "@/lib/open-project";
import { anchorSelector, cardSelector, cssVar } from "./contract";
import { frameAt, measureGeometry, type Geometry } from "./geometry";
import { OverlayProvider } from "./OverlayContext";
import { hideAll, paintFrame, placeCopy, type OverlayParts } from "./paint";
import { useModalBehavior } from "./useModalBehavior";

const DURATION = 0.7;
/** Leaving is shorter than arriving: people want to see it finish. */
const CLOSE_DURATION = 0.5;
/** Clearly slow start (11% done at 30% of the time), fast middle, long soft landing. */
const EASE = [0.7, 0, 0.15, 1] as const;

const prefersReducedMotion = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * The project page as a frame that grows out of the home card.
 *
 * The page is real and already laid out at full size; what changes is how much
 * of it is visible. A clip-path starts as the card's rectangle and opens up to
 * the whole window, while the page glides from "title over the card's title" to
 * its natural position. So growing the frame reveals content that was already
 * there, instead of fading it in. Nothing extra is rendered on the home: this
 * only mounts when a project is opened.
 *
 * This component owns the lifecycle (open, close, hand-over to the card). The
 * maths is in `geometry.ts`, the DOM writes in `paint.ts`, the modal behaviour
 * (scroll lock, inert background, Escape, focus) in `useModalBehavior.ts`, and
 * the anchors it pairs up in `contract.ts`.
 */
export function ProjectOverlay({
  slug,
  title,
  children,
}: {
  slug: string;
  title: string;
  children: React.ReactNode;
}) {
  const router = useRouter();
  const scrim = useRef<HTMLDivElement>(null);
  const shadow = useRef<HTMLDivElement>(null);
  const layer = useRef<HTMLDivElement>(null);
  const content = useRef<HTMLDivElement>(null);
  const bleed = useRef<HTMLDivElement>(null);
  const ownParts = useRef<(HTMLElement | null)[]>([]);

  const parts = useRef<OverlayParts | null>(null);
  const geometry = useRef<Geometry | null>(null);
  const hiddenCard = useRef<HTMLElement | null>(null);
  const closing = useRef(false);

  const paint = useCallback((progress: number) => {
    if (!parts.current) return;
    const view = {
      width: document.documentElement.clientWidth,
      height: document.documentElement.clientHeight,
    };
    paintFrame(frameAt(progress, geometry.current, view), parts.current);
  }, []);

  /** Reads the card and the page; stores the geometry and tells the header where the card sits. */
  const measure = useCallback(() => {
    const el = content.current;
    const card = hiddenCard.current;
    const measured = el && card && measureGeometry(card, el);
    geometry.current = measured ? measured.geometry : null;
    if (el && measured) {
      el.style.setProperty(cssVar.cardOffset, `${measured.anchor.offset}px`);
      el.style.setProperty(cssVar.cardHeight, `${measured.anchor.height}px`);
    }
    return geometry.current;
  }, []);

  // Open: measure the card, jump to its state before paint, then grow.
  useLayoutEffect(() => {
    const page = content.current;
    const bleedEl = bleed.current;
    if (!page || !bleedEl || !scrim.current || !shadow.current || !layer.current) return;

    const cover = page.querySelector<HTMLElement>(anchorSelector("cover"));
    const source = cover?.querySelector("img") ?? null;
    parts.current = {
      scrim: scrim.current,
      shadow: shadow.current,
      layer: layer.current,
      content: page,
      cover,
      copy: null,
      back: page.querySelector<HTMLElement>(anchorSelector("back")),
    };
    ownParts.current = [scrim.current, shadow.current, layer.current, bleedEl];

    // Which card was clicked? (The same project can be listed more than once.) Falls
    // back to the first one, e.g. for a navigation that didn't start from a card click.
    const clicked = projectOpening.clickedCard();
    hiddenCard.current =
      clicked && clicked.matches(cardSelector(slug))
        ? clicked
        : document.querySelector<HTMLElement>(cardSelector(slug));

    // Start from the untouched layout: in dev, React runs this effect twice and
    // the second run would otherwise measure the page while still shifted.
    geometry.current = null;
    paint(1);
    const g = measure();

    if (g && source) {
      const n = g.cover.natural;
      const copy = source.cloneNode(true) as HTMLImageElement;
      copy.alt = "";
      copy.setAttribute("aria-hidden", "true");
      copy.style.cssText = `position:absolute;display:none;max-width:none;margin:0;left:${n.left}px;top:${n.top}px;width:${n.width}px;height:${n.height}px;transform-origin:0 0;`;
      bleedEl.replaceChildren(copy);
      parts.current.copy = copy;
    }

    // The overlay takes the card's place, so it isn't drawn twice.
    if (hiddenCard.current) hiddenCard.current.style.visibility = "hidden";

    const controls =
      g && !prefersReducedMotion()
        ? (paint(0), animate(0, 1, { duration: DURATION, ease: EASE, onUpdate: paint }))
        : null;

    projectOpening.opened();
    return () => {
      projectOpening.closed();
      controls?.stop();
      if (hiddenCard.current) hiddenCard.current.style.visibility = "";
      bleedEl.replaceChildren();
      parts.current = null;
    };
  }, [slug, paint, measure]);

  const close = useCallback(async () => {
    if (closing.current) return;
    closing.current = true;
    const el = layer.current;
    if (el && el.scrollTop > 0) el.scrollTo({ top: 0 });

    const g = measure();
    if (g && parts.current && !prefersReducedMotion()) {
      await animate(1, 0, { duration: CLOSE_DURATION, ease: EASE, onUpdate: paint });

      // Hand over to the real card with no crossfade (a fade draws the laptop twice and
      // flashes). The copy was moved by transforms, which the compositor resamples; set
      // it to the card laptop's own box instead, so it paints the same pixels, then
      // reveal the card and drop the frame in the same frame.
      if (parts.current?.copy) placeCopy(parts.current.copy, g.cover.target);
      if (hiddenCard.current) hiddenCard.current.style.visibility = "";
      hideAll(ownParts.current);
    }
    router.back();
  }, [measure, paint, router]);

  useModalBehavior(layer, ownParts, () => void close());

  return (
    <OverlayProvider value={{ close }}>
      <div
        ref={scrim}
        aria-hidden
        onClick={() => void close()}
        className="fixed inset-0 z-40 bg-black opacity-0"
      />
      <div
        ref={shadow}
        aria-hidden
        className="shadow-overlay pointer-events-none fixed z-[45] opacity-0"
      />
      <div
        ref={layer}
        role="dialog"
        aria-modal="true"
        aria-label={title}
        tabIndex={-1}
        className="fixed inset-0 z-50 overflow-y-auto overscroll-contain bg-white outline-none"
      >
        <div ref={content}>{children}</div>
      </div>
      <div ref={bleed} aria-hidden className="pointer-events-none fixed inset-0 z-[60]" />
    </OverlayProvider>
  );
}
