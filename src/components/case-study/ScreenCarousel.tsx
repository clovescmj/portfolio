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
 * Screens in large cards that scroll sideways and snap one at a time, with a headline over
 * each image and a row of dots that follows the scroll and jumps to a card. The cards run
 * from one edge of the screen to the other and the active one sits in the middle, the first
 * and the last included. Widths are measured against the nearest `@container`, which must
 * be as wide as the page (so a scrollbar never adds sideways scroll). The scroller is a
 * labelled, focusable region, so the arrow keys scroll it too.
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
    <div className="flex flex-col items-center gap-8">
      <div
        ref={scroller}
        role="region"
        aria-label="Screens"
        tabIndex={0}
        className="full-bleed relative snap-x snap-mandatory [scrollbar-width:none] overflow-x-auto px-[calc((100cqw-min(88cqw,60rem))/2)] [&::-webkit-scrollbar]:hidden"
      >
        <ul className="flex w-max gap-5">
          {slides.map((slide) => (
            <li
              key={slide.image.src}
              className="w-[min(88cqw,60rem)] shrink-0 snap-center"
            >
              <figure className="bg-surface-control rounded-card pt-panel flex h-full flex-col items-center gap-6 px-6 pb-8 text-center md:px-12">
                <figcaption className="flex max-w-[34rem] flex-col gap-2">
                  <ScreenCaption title={slide.title} caption={slide.caption} />
                </figcaption>
                <Image
                  src={slide.image}
                  alt={slide.alt}
                  sizes="(min-width: 960px) 840px, 88vw"
                  className="mt-auto h-auto w-full max-w-[46rem]"
                />
              </figure>
            </li>
          ))}
        </ul>
      </div>

      <div className="bg-surface-control rounded-pill flex items-center gap-2 px-4 py-3">
        {slides.map((slide, index) => (
          <button
            key={slide.image.src}
            type="button"
            aria-label={`Show screen ${index + 1} of ${slides.length}`}
            aria-current={index === active}
            onClick={() => show(index)}
            className="cursor-pointer p-1"
          >
            <span
              className={cn(
                "rounded-pill ease-snappy block h-2 transition-[width,background-color] duration-(--duration-hover)",
                index === active ? "bg-ink w-6" : "bg-ink-muted/40 w-2",
              )}
            />
          </button>
        ))}
      </div>
    </div>
  );
}
