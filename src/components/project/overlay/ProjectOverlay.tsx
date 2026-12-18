"use client";

import { animate } from "motion/react";
import { useRouter } from "next/navigation";
import { useCallback, useLayoutEffect, useRef } from "react";
import {
  isPhone,
  OVERLAY_CLOSE_DURATION,
  OVERLAY_EASE,
  OVERLAY_OPEN_DURATION,
  PHONE_CARD_SPRING,
  prefersReducedMotion,
  REWOUND_CLOSE_DURATION,
} from "@/lib/motion";
import { cn } from "@/lib/cn";
import { projectOpening } from "@/lib/open-project";
import { anchorSelector, cardSelector, cssVar } from "./contract";
import { frameAt, measureGeometry, type Geometry } from "./geometry";
import { hideOnceCovered } from "./handover";
import { OverlayProvider } from "./OverlayContext";
import { hideAll, paintFrame, placeCopy, type OverlayParts } from "./paint";
import { rewind } from "./rewind";
import { placeScrim, scrimClass } from "./scrim";
import { useModalBehavior } from "./useModalBehavior";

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
 * On phones it moves as an App Store card does, with its own spring: the card shrinks
 * under the finger (ProjectCardLink) and grows from that size into the page.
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
    // The same height `measure` and the clip use (see paint.ts).
    const view = {
      width: document.documentElement.clientWidth,
      height: parts.current.layer.offsetHeight,
    };
    paintFrame(frameAt(progress, geometry.current, view), parts.current);
  }, []);

  /** Reads the card and the page; stores the geometry and tells the header where the card sits. */
  const measure = useCallback(() => {
    const el = content.current;
    const card = hiddenCard.current;
    const measured = el && card && measureGeometry(card, el, layer.current?.offsetHeight);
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

    placeScrim(scrim.current);

    // Start from the untouched layout: in dev, React runs this effect twice and
    // the second run would otherwise measure the page while still shifted.
    geometry.current = null;
    paint(1);
    const g = measure();

    if (g?.cover && source) {
      const n = g.cover.natural;
      const copy = source.cloneNode(true) as HTMLImageElement;
      copy.alt = "";
      // Painted in the very frame the card is hidden: a clone left to load lazily, or to
      // decode when it can, shows an empty box for a moment.
      copy.loading = "eager";
      copy.decoding = "sync";
      copy.setAttribute("aria-hidden", "true");
      copy.style.cssText = `position:absolute;display:none;max-width:none;margin:0;left:${n.left}px;top:${n.top}px;width:${n.width}px;height:${n.height}px;transform-origin:0 0;`;
      bleedEl.replaceChildren(copy);
      parts.current.copy = copy;
    }

    // The overlay takes the card's place, so it isn't drawn twice.
    const cancelHide = hiddenCard.current
      ? hideOnceCovered(hiddenCard.current)
      : undefined;

    const controls =
      g && !prefersReducedMotion()
        ? (paint(0),
          animate(0, 1, {
            ...(isPhone()
              ? PHONE_CARD_SPRING
              : { duration: OVERLAY_OPEN_DURATION, ease: OVERLAY_EASE }),
            onUpdate: paint,
          }))
        : null;

    return () => {
      controls?.stop();
      cancelHide?.();
      const card = hiddenCard.current;
      if (card) {
        card.style.visibility = card.style.scale = card.style.transition = "";
        // Out of its pressed size, also when the page was left by the browser's Back.
        projectOpening.release(card);
      }
      bleedEl.replaceChildren();
      parts.current = null;
    };
  }, [slug, paint, measure]);

  const close = useCallback(async () => {
    if (closing.current) return;
    closing.current = true;
    const el = layer.current;
    // Read by the page's floating close button, which gets out of the way at once.
    el?.setAttribute("data-closing", "");
    const rewound =
      !!el &&
      !!content.current &&
      (await rewind(el, content.current, ...(bleed.current ? [bleed.current] : [])));
    const duration = rewound ? REWOUND_CLOSE_DURATION : OVERLAY_CLOSE_DURATION;

    // A card pressed on a phone has stayed small under the page: it goes back to its
    // size unseen, before being measured.
    const card = hiddenCard.current;
    if (card && isPhone()) {
      card.style.transition = "none";
      card.style.scale = "1";
      projectOpening.release(card);
    }

    placeScrim(scrim.current);
    const g = measure();
    if (g && parts.current && !prefersReducedMotion()) {
      await animate(1, 0, {
        ...(isPhone() ? PHONE_CARD_SPRING : { duration, ease: OVERLAY_EASE }),
        onUpdate: paint,
      });

      // Hand over to the real card with no crossfade (a fade draws the laptop twice and
      // flashes). The copy was moved by transforms, which the compositor resamples; set
      // it to the card laptop's own box instead, so it paints the same pixels, then
      // reveal the card and drop the frame in the same frame.
      if (parts.current?.copy && g.cover) placeCopy(parts.current.copy, g.cover.target);
      if (hiddenCard.current) hiddenCard.current.style.visibility = "";
      hideAll(ownParts.current);
    }
    // Gone already (the browser's Back was pressed meanwhile): one step back is enough.
    if (!parts.current) return;
    router.back();
  }, [measure, paint, router]);

  useModalBehavior(layer, ownParts, () => void close());

  return (
    <OverlayProvider value={{ close }}>
      <div
        ref={scrim}
        aria-hidden
        onClick={() => void close()}
        className={cn("z-scrim", scrimClass)}
      />
      <div
        ref={shadow}
        aria-hidden
        className="shadow-overlay z-overlay-shadow pointer-events-none fixed opacity-0"
      />
      <div
        ref={layer}
        role="dialog"
        aria-modal="true"
        aria-label={title}
        tabIndex={-1}
        className="z-overlay bg-surface fixed inset-0 overflow-y-auto overscroll-contain outline-none max-md:[--animate-section:none] md:[--enter-wait:var(--delay-overlay-enter)]"
      >
        <div ref={content}>{children}</div>
      </div>
      <div
        ref={bleed}
        aria-hidden
        className="z-overlay-bleed pointer-events-none fixed inset-0"
      />
    </OverlayProvider>
  );
}
