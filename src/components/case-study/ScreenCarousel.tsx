"use client";

import Image, { type StaticImageData } from "next/image";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/cn";
import { ScreenCaption } from "./ScreenCaption";

type Slide = {
  image: StaticImageData;
  alt: string;
  title: string;
  caption: string;
};

/** The scroll position that centres a card (the scroller is its offset parent). */
const positionOf = (el: HTMLElement, card: HTMLElement) =>
  card.offsetLeft - (el.clientWidth - card.offsetWidth) / 2;

/** The two looks: grey cards on a light page, or bare screens in a spotlight on a dark band. */
const looks = {
  cards: {
    gap: "gap-8",
    figure: "rounded-card pt-panel bg-surface-control pb-8",
    image: "max-w-[46rem]",
    dots: "bg-surface-control",
    dot: "ease-snappy duration-(--duration-hover)",
    dotOn: "bg-ink",
    dotOff: "bg-ink-muted/40",
  },
  spotlight: {
    // With the 2px each figure keeps for the outline: 24px to the caption and the dots.
    gap: "gap-[1.375rem]",
    figure:
      "ease-emphasized py-0.5 transition-[opacity,scale,translate] duration-(--duration-fade)",
    image: "rounded-card outline-surface-outline max-w-[54rem] outline-2",
    dots: "bg-surface-tint",
    dot: "ease-emphasized duration-(--duration-fade)",
    dotOn: "bg-surface",
    dotOff: "bg-surface/40",
  },
} as const;

/**
 * Screens in large cards that scroll sideways and snap one at a time, with a headline over
 * each image and a row of dots that follows the scroll and jumps to a card. The cards run
 * from one edge of the screen to the other and the active one sits in the middle, the first
 * and the last included. Widths are measured against the nearest `@container`, which must
 * be as wide as the page (so a scrollbar never adds sideways scroll). The scroller is a
 * labelled, focusable region, so the arrow keys scroll it too.
 *
 * With `spotlight` (for a dark band) there are no cards: one caption stays in place and
 * fades from screen to screen, and the screens waiting at the sides are faded and smaller.
 */
export function ScreenCarousel({
  slides,
  spotlight = false,
}: {
  slides: readonly Slide[];
  spotlight?: boolean;
}) {
  const look = looks[spotlight ? "spotlight" : "cards"];
  const scroller = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  // Follow the scroll: the active dot is the card nearest to its resting position.
  useEffect(() => {
    const el = scroller.current;
    if (!el) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const cards = Array.from(el.querySelectorAll<HTMLElement>("li"));
      let nearest = 0;
      let best = Infinity;
      cards.forEach((card, index) => {
        const distance = Math.abs(positionOf(el, card) - el.scrollLeft);
        if (distance < best) {
          best = distance;
          nearest = index;
        }
      });
      setActive(nearest);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      el.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  function show(index: number) {
    const el = scroller.current;
    const card = el?.querySelectorAll<HTMLElement>("li")[index];
    if (el && card) el.scrollTo({ left: positionOf(el, card), behavior: "smooth" });
  }

  return (
    <div className={cn("flex flex-col items-center", look.gap)}>
      {/* All the captions share a cell, so its height never jumps. Screen readers get
          each card's own caption instead. */}
      {spotlight && (
        <div aria-hidden="true" className="grid max-w-[34rem] text-center">
          {slides.map((slide, index) => (
            <span
              key={slide.image.src}
              className={cn(
                "ease-emphasized text-label text-surface-muted text-balance transition-opacity [grid-area:1/1]",
                index === active
                  ? "duration-500 motion-safe:delay-200"
                  : "opacity-0 duration-(--duration-press)",
              )}
            >
              {slide.caption}
            </span>
          ))}
        </div>
      )}

      <div
        ref={scroller}
        role="region"
        aria-label="Screens"
        tabIndex={0}
        className="full-bleed relative snap-x snap-mandatory [scrollbar-width:none] overflow-x-auto px-[calc((100cqw-min(88cqw,60rem))/2)] [&::-webkit-scrollbar]:hidden"
      >
        <ul className="flex w-max gap-5">
          {slides.map((slide, index) => (
            <li
              key={slide.image.src}
              className="w-[min(88cqw,60rem)] shrink-0 snap-center"
            >
              {/* The figure is what fades and shrinks, never the li: scroll snapping
                  measures the li, and moving it would pull the scroll around mid-way.
                  The 5% slide gives back what shrinking takes, so the room beside the
                  middle screen stays. */}
              <figure
                className={cn(
                  "flex h-full flex-col items-center gap-6 px-6 text-center md:px-12",
                  look.figure,
                  spotlight && index !== active && "scale-90 opacity-40",
                  spotlight && index < active && "translate-x-[5%]",
                  spotlight && index > active && "-translate-x-[5%]",
                )}
              >
                <figcaption
                  className={spotlight ? "sr-only" : "flex max-w-[34rem] flex-col gap-2"}
                >
                  <ScreenCaption title={slide.title} caption={slide.caption} />
                </figcaption>
                <Image
                  src={slide.image}
                  alt={slide.alt}
                  sizes={`(min-width: 960px) ${spotlight ? 864 : 840}px, 88vw`}
                  className={cn("mt-auto h-auto w-full", look.image)}
                />
              </figure>
            </li>
          ))}
        </ul>
      </div>

      <div className={cn("rounded-pill flex items-center px-3", look.dots)}>
        {slides.map((slide, index) => (
          <button
            key={slide.image.src}
            type="button"
            aria-label={`Show screen ${index + 1} of ${slides.length}`}
            aria-current={index === active}
            onClick={() => show(index)}
            // The padding is the click area: the whole height of the pill, and
            // up to the next dot on each side.
            className="cursor-pointer px-2 py-4"
          >
            <span
              className={cn(
                "rounded-pill block h-2 transition-[width,background-color]",
                look.dot,
                index === active ? cn("w-6", look.dotOn) : cn("w-2", look.dotOff),
              )}
            />
          </button>
        ))}
      </div>
    </div>
  );
}
