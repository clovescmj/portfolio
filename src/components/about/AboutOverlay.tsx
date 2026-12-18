"use client";

import { animate } from "motion/react";
import { useRouter } from "next/navigation";
import { useCallback, useLayoutEffect, useRef } from "react";
import { HERO_ID } from "@/components/home/anchors";
import { anchorSelector } from "@/components/project/overlay/contract";
import { OverlayProvider } from "@/components/project/overlay/OverlayContext";
import {
  hideAll,
  paintFrame,
  type OverlayParts,
} from "@/components/project/overlay/paint";
import { TUNING } from "@/components/project/overlay/geometry";
import { hideOnceCovered } from "@/components/project/overlay/handover";
import { rewind } from "@/components/project/overlay/rewind";
import { placeScrim, scrimClass } from "@/components/project/overlay/scrim";
import { useModalBehavior } from "@/components/project/overlay/useModalBehavior";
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
import { aboutFrame, measureHero, type HeroGeometry } from "./hero-frame";
import { useSheetDrag } from "./useSheetDrag";

/**
 * The About page, over the home or over a case.
 *
 * Opened from the home's hero it is a frame that grows out of it, with the same frame maths
 * and DOM writes as a project growing out of its card: the page is real and laid out at full
 * size, and a clip-path opens from around the hero to the whole window. The page's hero
 * starts exactly over the home's, so it seems to stay while its links fade and the rest of
 * the page comes in under it. With no hero to grow from (opened from the footer, where it is
 * mostly out of sight, or over a case) the page simply fades in and out.
 *
 * On phones it is a sheet, as iOS has them: a window that slides up over the dimmed page,
 * leaving a strip of it in sight, and that can be pulled back down (`useSheetDrag`). Inside,
 * the close button sits where it does on a case, and the page opens more compactly
 * (`data-sheet`, see AboutView and Hero).
 */
export function AboutOverlay({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  const router = useRouter();
  const scrim = useRef<HTMLDivElement>(null);
  const shadow = useRef<HTMLDivElement>(null);
  const layer = useRef<HTMLDivElement>(null);
  const content = useRef<HTMLDivElement>(null);
  const ownParts = useRef<(HTMLElement | null)[]>([]);

  const parts = useRef<OverlayParts | null>(null);
  const geometry = useRef<HeroGeometry | null>(null);
  const closing = useRef(false);
  /** Whether a project is open over the home, hiding its hero (read as About opens). */
  const covered = useRef(false);
  const painted = useRef(1);

  const paint = useCallback((progress: number) => {
    const p = parts.current;
    if (!p) return;
    painted.current = progress;
    // On phones: no frame, the sheet slides and the scrim comes with it.
    if (isPhone()) {
      p.layer.style.transform =
        progress < 1 ? `translateY(${(1 - progress) * 100}%)` : "";
      p.scrim.style.opacity = String(progress * TUNING.scrimOpacity);
      return;
    }
    const view = {
      width: document.documentElement.clientWidth,
      height: document.documentElement.clientHeight,
    };
    const frame = aboutFrame(progress, geometry.current, view);
    paintFrame(frame.frame, p);
    // No hero to grow from: the whole page fades instead.
    p.layer.style.opacity = geometry.current ? "" : String(progress);

    const actions = p.content.querySelector<HTMLElement>(anchorSelector("actions"));
    if (actions) {
      actions.style.visibility = frame.actions === null ? "" : "visible";
      actions.style.opacity = frame.actions === null ? "" : String(frame.actions);
    }
    // The portrait, inside the room it takes on the page.
    const portrait = p.content.querySelector<HTMLElement>(
      `${anchorSelector("portrait")} > *`,
    );
    if (portrait) {
      const box = frame.portrait;
      if (box) portrait.style.setProperty("--zoom", String(box.zoom));
      else portrait.style.removeProperty("--zoom");
      Object.assign(
        portrait.style,
        box === null
          ? { left: "", top: "", width: "", height: "", right: "", bottom: "" }
          : {
              left: `${box.left}px`,
              top: `${box.top}px`,
              width: `${box.width}px`,
              height: `${box.height}px`,
              right: "auto",
              bottom: "auto",
            },
      );
    }
    const hero = p.content.querySelector<HTMLElement>(anchorSelector("hero"));
    if (hero) hero.style.opacity = frame.hero === null ? "" : String(frame.hero);
  }, []);

  /** Reads the home's hero and the page's, at rest. */
  const measure = useCallback(() => {
    const home = document.getElementById(HERO_ID);
    const page = content.current?.querySelector<HTMLElement>(anchorSelector("hero"));
    // No geometry on phones (the sheet slides, see `paint`), nor over a project: there is
    // no hero in sight to grow from, so the page only fades.
    geometry.current =
      home && page && !isPhone() && !covered.current ? measureHero(home, page) : null;
  }, []);

  useLayoutEffect(() => {
    const page = content.current;
    if (!page || !scrim.current || !shadow.current || !layer.current) return;

    parts.current = {
      scrim: scrim.current,
      shadow: shadow.current,
      layer: layer.current,
      content: page,
      cover: null,
      copy: null,
      back: page.querySelector<HTMLElement>(anchorSelector("back")),
    };
    ownParts.current = [scrim.current, shadow.current, layer.current];

    placeScrim(scrim.current);
    // Before this overlay makes the page inert itself (`useModalBehavior`).
    covered.current = !!document.getElementById(HERO_ID)?.closest("[inert]");

    // Start from the untouched layout (React runs this twice in development).
    geometry.current = null;
    paint(1);
    measure();

    // The overlay takes the hero's place, so it isn't drawn twice. When it only fades in
    // (no hero to grow from), what is left of the home's stays.
    const home = document.getElementById(HERO_ID);
    const cancelHide = home && geometry.current ? hideOnceCovered(home) : undefined;
    // The button held by the click that opened this (HeroActions): the page's copy takes
    // over its look, and the home's is released, unseen, ready for the return.
    const clicked = home?.querySelector(anchorSelector("actions"));
    if (clicked?.hasAttribute("data-held")) {
      page.querySelector(anchorSelector("actions"))?.setAttribute("data-held", "");
      clicked.removeAttribute("data-held");
    }

    const controls = prefersReducedMotion()
      ? null
      : (paint(0),
        animate(0, 1, {
          ...(isPhone()
            ? PHONE_CARD_SPRING
            : { duration: OVERLAY_OPEN_DURATION, ease: OVERLAY_EASE }),
          onUpdate: paint,
        }));

    return () => {
      controls?.stop();
      cancelHide?.();
      if (home) home.style.visibility = "";
      parts.current = null;
    };
  }, [paint, measure]);

  const close = useCallback(async () => {
    if (closing.current) return;
    closing.current = true;
    const el = layer.current;
    // Read by the page's floating close button, which gets out of the way at once.
    el?.setAttribute("data-closing", "");
    // The links come back at rest.
    el?.querySelector(anchorSelector("actions"))?.removeAttribute("data-held");
    // Only a frame going back into the hero needs the page at its top. With no hero to
    // shrink into (and on phones) the page leaves from where it is.
    placeScrim(scrim.current);
    measure();
    const rewound =
      !!geometry.current &&
      !!el &&
      !!content.current &&
      (await rewind(el, content.current));
    const duration = rewound ? REWOUND_CLOSE_DURATION : OVERLAY_CLOSE_DURATION;

    // Again: bringing the page to its top moved the page's hero.
    measure();
    if (parts.current && !prefersReducedMotion()) {
      const hero = document.getElementById(HERO_ID);
      if (hero) hero.style.visibility = geometry.current ? "hidden" : "";
      // A sheet let go part way down leaves from there.
      await animate(isPhone() ? painted.current : 1, 0, {
        ...(isPhone() ? PHONE_CARD_SPRING : { duration, ease: OVERLAY_EASE }),
        onUpdate: paint,
      });
      // Hand over to the real hero in the same frame.
      const home = document.getElementById(HERO_ID);
      if (home) home.style.visibility = "";
      hideAll(ownParts.current);
    }
    // Gone already (the browser's Back was pressed meanwhile): one step back is enough.
    if (!parts.current) return;
    router.back();
  }, [measure, paint, router]);

  useModalBehavior(layer, ownParts, () => void close());
  const dismiss = useCallback(() => void close(), [close]);
  useSheetDrag(layer, { paint, progress: painted, closing, onDismiss: dismiss });

  return (
    <OverlayProvider value={{ close }}>
      {/* All at the overlays' own level: coming after a project's, they cover it. */}
      <div
        ref={scrim}
        aria-hidden
        onClick={() => void close()}
        className={cn("z-overlay", scrimClass)}
      />
      <div
        ref={shadow}
        aria-hidden
        className="shadow-overlay z-overlay pointer-events-none fixed opacity-0"
      />
      <div
        ref={layer}
        role="dialog"
        aria-modal="true"
        aria-label={title}
        tabIndex={-1}
        className="z-overlay bg-surface max-md:rounded-t-card fixed inset-0 overflow-y-auto overscroll-contain outline-none max-md:top-10 max-md:[--animate-section:none] md:[--enter-wait:var(--delay-overlay-enter)]"
      >
        <div ref={content} data-sheet>
          {children}
        </div>
      </div>
    </OverlayProvider>
  );
}
