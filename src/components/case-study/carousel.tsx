"use client";

import { useEffect, useRef, useState, type RefObject } from "react";
import { cn } from "@/lib/cn";

/*
 * What the carousels on dark bands share: following a snapping scroller, the dots that show
 * and set where it is, and the look of the slides waiting at the sides. Slides are the
 * `li`s of the scroller.
 */

/** The scroll position that centres a card (the scroller is its offset parent). */
const positionOf = (el: HTMLElement, card: HTMLElement) =>
  card.offsetLeft - (el.clientWidth - card.offsetWidth) / 2;

export function useSnapCarousel(): {
  scroller: RefObject<HTMLDivElement | null>;
  active: number;
  show: (index: number) => void;
} {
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
    if (!el || !card) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollTo({ left: positionOf(el, card), behavior: still ? "auto" : "smooth" });
  }

  return { scroller, active, show };
}

/**
 * The classes of what is inside a slide: faded and smaller while it waits at a side. It
 * goes on a child of the `li`, never the `li`: scroll snapping measures the `li`, and
 * moving it would pull the scroll around mid-way. The 5% slide gives back what shrinking
 * takes, so the room beside the middle slide stays. Where `spotlight-follow` applies, the
 * scroll drives the same values and these are overridden.
 */
export function spotlight(index: number, active: number) {
  return cn(
    "spotlight-follow ease-emphasized transition-[opacity,scale,translate] duration-(--duration-fade)",
    index !== active && "scale-90 opacity-40",
    index < active && "translate-x-[5%]",
    index > active && "-translate-x-[5%]",
  );
}

export function Dots({
  keys,
  active,
  onShow,
  label,
}: {
  keys: readonly string[];
  active: number;
  onShow: (index: number) => void;
  /** What a slide is called, as in "Show screen 2 of 6". */
  label: string;
}) {
  return (
    <div className="rounded-pill bg-surface-tint flex items-center px-3">
      {keys.map((key, index) => (
        <button
          key={key}
          type="button"
          aria-label={`Show ${label} ${index + 1} of ${keys.length}`}
          aria-current={index === active}
          onClick={() => onShow(index)}
          // The padding is the click area: the whole height of the pill, and up to the
          // next dot on each side. On a touch screen it also reaches 2px past the pill, for 44.
          className="relative cursor-pointer px-2 py-4 pointer-coarse:after:absolute pointer-coarse:after:inset-x-0 pointer-coarse:after:-inset-y-0.5 pointer-coarse:after:content-['']"
        >
          <span
            className={cn(
              "rounded-pill ease-emphasized block h-2 transition-[width,background-color] duration-(--duration-slide)",
              index === active ? "bg-surface w-6" : "bg-surface/40 w-2",
            )}
          />
        </button>
      ))}
    </div>
  );
}
