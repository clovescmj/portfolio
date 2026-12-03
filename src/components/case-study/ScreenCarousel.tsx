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

/**
 * Screens that scroll sideways and snap one at a time on a dark band, with a row of dots
 * that follows the scroll and jumps to a screen. The active one sits in the middle, the
 * first and the last included, and those waiting at the sides are faded and smaller. One
 * caption stays in place above and fades from screen to screen. Widths are measured against
 * the nearest `@container`, which must be as wide as the page (so a scrollbar never adds
 * sideways scroll). The scroller is a labelled, focusable region, so the arrow keys scroll
 * it too.
 */
export function ScreenCarousel({ slides }: { slides: readonly Slide[] }) {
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
    // The gap, with the 2px each figure keeps for the outline: 24px to caption and dots.
    <div className="flex flex-col items-center gap-[1.375rem]">
      {/* All the captions share a cell, so its height never jumps. Screen readers get
          each screen's own caption instead. */}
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

      <div
        ref={scroller}
        role="region"
        aria-label="Screens"
        tabIndex={0}
        className="full-bleed relative snap-x snap-mandatory [scrollbar-width:none] overflow-x-auto px-[3cqw] md:px-[calc((100cqw-min(88cqw,60rem))/2)] [&::-webkit-scrollbar]:hidden"
      >
        <ul className="flex w-max gap-5">
          {slides.map((slide, index) => (
            <li
              key={slide.image.src}
              // On a phone the screen takes almost the whole width.
              className="w-[94cqw] shrink-0 snap-center md:w-[min(88cqw,60rem)]"
            >
              {/* The figure is what fades and shrinks, never the li: scroll snapping
                  measures the li, and moving it would pull the scroll around mid-way.
                  The 5% slide gives back what shrinking takes, so the room beside the
                  middle screen stays. */}
              <figure
                className={cn(
                  "ease-emphasized flex h-full flex-col items-center gap-6 py-0.5 text-center transition-[opacity,scale,translate] duration-(--duration-fade) md:px-12",
                  index !== active && "scale-90 opacity-40",
                  index < active && "translate-x-[5%]",
                  index > active && "-translate-x-[5%]",
                )}
              >
                <figcaption className="sr-only">
                  <ScreenCaption title={slide.title} caption={slide.caption} />
                </figcaption>
                <Image
                  src={slide.image}
                  alt={slide.alt}
                  sizes="(min-width: 960px) 864px, 94vw"
                  className="md:rounded-card outline-surface-outline mt-auto h-auto w-full max-w-[54rem] outline-2"
                />
              </figure>
            </li>
          ))}
        </ul>
      </div>

      <div className="rounded-pill bg-surface-tint flex items-center px-3">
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
                "rounded-pill ease-emphasized block h-2 transition-[width,background-color] duration-(--duration-fade)",
                index === active ? "bg-surface w-6" : "bg-surface/40 w-2",
              )}
            />
          </button>
        ))}
      </div>
    </div>
  );
}
