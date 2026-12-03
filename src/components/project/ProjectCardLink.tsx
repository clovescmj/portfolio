"use client";

import Link from "next/link";
import { useState } from "react";
import { projectOpening, useIsResting } from "@/lib/open-project";

const press =
  "ease-snappy motion-safe:max-md:transition-[scale] motion-safe:max-md:duration-(--duration-press) motion-safe:max-md:data-[pressed]:scale-[0.97] motion-safe:max-md:data-[opening]:scale-[0.97]";

const unpress = (card: HTMLElement, after: number) =>
  window.setTimeout(() => delete card.dataset.pressed, after);

type ProjectCardLinkProps = {
  href: string;
  /** Lets the project overlay find this card to grow out of it. */
  slug: string;
  className?: string;
  "aria-labelledby"?: string;
  "aria-describedby"?: string;
  children: React.ReactNode;
};

/**
 * Link to a project. It is the `group` for the card's hover (see ProjectCardSurface).
 *
 * On a plain click the card reports itself to the open-project store (`lib/open-project`)
 * and is held at its resting size (`data-opening`, which cancels the hover): it eases
 * back while the page starts to grow out of it (the overlay begins from the card's size
 * at that moment and settles to the rest size). It stays at rest until the pointer
 * leaves, so it doesn't spring back to its hover size under the opening page.
 * `scroll={false}` keeps the home where it is.
 *
 * On phones the whole card shrinks a little under the finger, and stays small after the
 * click until the overlay grows the page out of it, so it never bounces back first. The
 * press is `data-pressed`, not `:active`: Safari drops `:active` before the click comes,
 * and the card would jump to full size for a moment.
 */
export function ProjectCardLink({ slug, className, ...props }: ProjectCardLinkProps) {
  // The element itself (a callback ref in state, so the card re-renders once it is mounted).
  const [card, setCard] = useState<HTMLAnchorElement | null>(null);
  const resting = useIsResting(card);

  function onClick(event: React.MouseEvent<HTMLAnchorElement>) {
    const plain =
      event.button === 0 &&
      !event.metaKey &&
      !event.ctrlKey &&
      !event.shiftKey &&
      !event.altKey;
    if (plain) projectOpening.begin(event.currentTarget);
  }

  return (
    <Link
      {...props}
      ref={setCard}
      data-project-card={slug}
      data-opening={resting ? "" : undefined}
      scroll={false}
      onClick={onClick}
      onMouseLeave={(event) => projectOpening.release(event.currentTarget)}
      onPointerDown={(event) => {
        if (event.pointerType === "mouse") return;
        projectOpening.release(event.currentTarget);
        event.currentTarget.dataset.pressed = "";
      }}
      // The finger is up: leave time for the click, which takes over (`data-opening`).
      onPointerUp={(event) => unpress(event.currentTarget, 150)}
      // The touch turned into a scroll.
      onPointerCancel={(event) => unpress(event.currentTarget, 0)}
      className={`group ${press} ${className ?? ""}`}
    />
  );
}
