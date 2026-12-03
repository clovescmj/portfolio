"use client";

import Image, { type StaticImageData } from "next/image";
import { cn } from "@/lib/cn";
import { Dots, spotlight, useSnapCarousel } from "./carousel";
import { ScreenCaption } from "./ScreenCaption";

type Slide = {
  image: StaticImageData;
  alt: string;
  title: string;
  caption: string;
};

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
  const { scroller, active, show } = useSnapCarousel();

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
        className="full-bleed relative snap-x snap-mandatory [scrollbar-width:none] overflow-x-auto px-(--slide-room) [--slide-room:3cqw] md:[--slide-room:calc((100cqw-min(88cqw,60rem))/2)] [&::-webkit-scrollbar]:hidden"
      >
        <ul className="flex w-max gap-5">
          {slides.map((slide, index) => (
            <li
              key={slide.image.src}
              // On a phone the screen takes almost the whole width.
              className="spotlight-track w-[94cqw] shrink-0 snap-center md:w-[min(88cqw,60rem)]"
            >
              <figure
                className={cn(
                  "flex h-full flex-col items-center gap-6 py-0.5 text-center md:px-12",
                  spotlight(index, active),
                )}
              >
                <figcaption className="sr-only">
                  <ScreenCaption title={slide.title} caption={slide.caption} />
                </figcaption>
                <Image
                  src={slide.image}
                  alt={slide.alt}
                  // Not lazy: a screen off to the side would only start loading on the
                  // swipe, leaving a hole. Low priority keeps it behind the rest of the page.
                  loading="eager"
                  fetchPriority="low"
                  sizes="(min-width: 960px) 864px, 94vw"
                  className="rounded-card-sm md:rounded-screen outline-surface-outline mt-auto h-auto w-full max-w-[54rem] outline-2"
                />
              </figure>
            </li>
          ))}
        </ul>
      </div>

      <Dots
        keys={slides.map((slide) => slide.image.src)}
        active={active}
        onShow={show}
        label="screen"
      />
    </div>
  );
}
