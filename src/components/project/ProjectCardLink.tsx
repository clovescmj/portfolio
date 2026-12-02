"use client";

import Link from "next/link";
import { useState } from "react";
import { projectOpening, useIsResting } from "@/lib/open-project";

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
      className={`group ${className ?? ""}`}
    />
  );
}
