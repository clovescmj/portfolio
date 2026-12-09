"use client";

import { animate, type AnimationPlaybackControls } from "motion/react";
import type { StaticImageData } from "next/image";
import { type CSSProperties, useRef } from "react";
import { CloseIcon } from "@/components/icons/CloseIcon";
import { IconButton } from "@/components/ui/IconButton";
import { PageImage } from "@/components/ui/PageImage";
import { cn } from "@/lib/cn";
import { prefersReducedMotion, ZOOM_DIM_DURATION, ZOOM_SPRING } from "@/lib/motion";

/** Where the large picture starts from: the page's one, as a move and a scale of it. */
type Geometry = { dx: number; dy: number; scale: number; radius: number };

/**
 * A picture whose details are too small where it sits: a click opens it at its own size, up to
 * the screen's width, over the page. As Apple opens a photo, each layer keeps its own time: the
 * page behind darkens quickly, while the picture grows out of its place on a spring and lands
 * softly; closing takes the same path back, and can turn around mid-way. Its corners stay the
 * same size all the way. Escape, the close button or a click beside it closes it. With reduced
 * motion it only fades.
 */
export function ZoomableImage({
  image,
  alt,
  sizes,
  priority,
  className,
}: {
  image: StaticImageData;
  alt: string;
  sizes: string;
  priority?: boolean;
  className?: string;
}) {
  const trigger = useRef<HTMLButtonElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  /** 0: on the page; 1: open. Kept so a turn mid-way starts from where the picture is. */
  const progress = useRef(0);
  const geometry = useRef<Geometry | null>(null);
  const motion = useRef<AnimationPlaybackControls | null>(null);
  const closing = useRef(false);

  const thumb = () => trigger.current?.querySelector("img") ?? null;
  const zoomed = () =>
    dialog.current?.querySelector<HTMLElement>("[data-zoomed]") ?? null;
  const fading = () => [...dialog.current!.querySelectorAll<HTMLElement>("[data-fade]")];

  /** The large picture laid out where it opens, against the page's one. */
  const measure = () => {
    const big = zoomed()!;
    const small = thumb();
    if (!small) return;
    big.style.transform = "none";
    big.style.borderRadius = "";
    big.style.outlineWidth = "";
    const to = big.getBoundingClientRect();
    const from = small.getBoundingClientRect();
    geometry.current = {
      dx: from.left - to.left,
      dy: from.top - to.top,
      scale: from.width / to.width,
      radius: parseFloat(getComputedStyle(big).borderTopLeftRadius),
    };
  };

  /**
   * Draws the picture at a point of the way, its corners and edge scaled back to their size. It
   * wears the page picture's edge and shadow, so nothing appears as it lands back in place.
   */
  const paint = (at: number) => {
    progress.current = at;
    const g = geometry.current;
    const big = zoomed();
    if (!g || !big) return;
    const scale = g.scale + (1 - g.scale) * at;
    big.style.transform = `translate(${g.dx * (1 - at)}px, ${g.dy * (1 - at)}px) scale(${scale})`;
    big.style.borderRadius = `${g.radius / scale}px`;
    big.style.outlineWidth = `${1 / scale}px`;
  };

  const fade = (to: 0 | 1, parts: HTMLElement[]) =>
    parts.forEach((part) =>
      animate(
        part,
        { opacity: [to ? 0 : 1, to] },
        { duration: ZOOM_DIM_DURATION, ease: "easeOut" },
      ),
    );

  const open = () => {
    const box = dialog.current!;
    box.showModal();
    // The page under it stays where it is.
    document.documentElement.style.overflow = "hidden";

    if (prefersReducedMotion() || !thumb()) {
      fade(1, [...fading(), zoomed()!]);
      return;
    }
    measure();
    paint(0);
    // Only one picture on screen: the page's one is the large one, moving.
    thumb()!.style.visibility = "hidden";
    fade(1, fading());
    motion.current = animate(0, 1, { ...ZOOM_SPRING, onUpdate: paint });
  };

  const close = async () => {
    if (closing.current) return;
    closing.current = true;
    const box = dialog.current!;

    if (prefersReducedMotion() || !geometry.current) {
      fade(0, [...fading(), zoomed()!]);
      await new Promise((done) => setTimeout(done, ZOOM_DIM_DURATION * 1000));
    } else {
      // From where the picture is now, even mid-way in: the spring turns, it doesn't jump.
      motion.current?.stop();
      const at = progress.current;
      measure();
      paint(at);
      fade(0, fading());
      motion.current = animate(at, 0, { ...ZOOM_SPRING, onUpdate: paint });
      await motion.current;
    }

    // The page's picture comes back in the same frame the large one goes: the dialog's close
    // event only fires a moment later, and waiting for it would leave a frame with neither.
    const small = thumb();
    if (small) small.style.visibility = "";
    box.close();
    closing.current = false;
  };

  return (
    <>
      <button
        ref={trigger}
        type="button"
        onClick={open}
        aria-label={`Open larger: ${alt}`}
        className="group block w-full cursor-zoom-in"
      >
        <PageImage
          src={image}
          alt=""
          sizes={sizes}
          priority={priority}
          className={cn(
            // Lifts a little under the pointer, as if floating off the page (no movement with reduced motion).
            "rounded-screen shadow-picture outline-line/50 ease-emphasized group-hover:shadow-picture-hover h-auto w-full outline transition-[scale,translate,box-shadow] duration-(--duration-lift) motion-safe:group-hover:-translate-y-1 motion-safe:group-hover:scale-[1.01]",
            className,
          )}
        />
      </button>

      <dialog
        ref={dialog}
        aria-label={alt}
        onCancel={(event) => {
          // Escape: the same way out as the button, animated.
          event.preventDefault();
          close();
        }}
        onClose={() => {
          document.documentElement.style.overflow = "";
          const small = thumb();
          if (small) small.style.visibility = "";
          const big = zoomed();
          if (big) big.style.cssText = "";
          fading().forEach((part) => (part.style.opacity = ""));
          geometry.current = null;
        }}
        className="m-0 h-dvh max-h-none w-dvw max-w-none overflow-auto bg-transparent p-0 backdrop:bg-transparent"
      >
        {/* The page behind, darkening. */}
        <div data-fade aria-hidden className="bg-ink/90 fixed inset-0" />
        {/* As tall as the screen allows, never taller, so it never scrolls up and down; on large
            screens no wider than the screen either. On phones it stays legible and scrolls
            sideways. Never past its own size. */}
        <div
          className="p-gutter relative flex min-h-full w-max min-w-full items-center justify-center"
          style={{ "--ratio": image.width / image.height } as CSSProperties}
          onClick={(event) => event.target === event.currentTarget && close()}
        >
          <PageImage
            data-zoomed
            src={image}
            alt={alt}
            sizes="1440px"
            className="rounded-screen shadow-picture outline-line/50 h-auto w-[min(90rem,(100dvh_-_2*var(--spacing-gutter))*var(--ratio))] max-w-none origin-top-left outline lg:w-[min(90rem,(100dvh_-_2*var(--spacing-gutter))*var(--ratio),100vw_-_2*var(--spacing-gutter))]"
          />
        </div>
        <div data-fade className="fixed top-4 right-4">
          <IconButton aria-label="Close" onClick={close} autoFocus>
            <CloseIcon />
          </IconButton>
        </div>
      </dialog>
    </>
  );
}
