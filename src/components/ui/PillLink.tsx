import Link from "next/link";
import type { ComponentPropsWithoutRef } from "react";
import { cn } from "@/lib/cn";

const pill =
  "bg-ink text-surface rounded-card relative pointer-coarse:after:absolute pointer-coarse:after:inset-x-0 pointer-coarse:after:-inset-y-1 pointer-coarse:after:content-[''] ease-in-out hover:bg-ink-muted focus-visible:bg-ink-muted in-data-held:bg-ink-muted in-data-held:transition-[scale] active:scale-95 active:duration-(--duration-press) whitespace-nowrap transition-[color,background-color,scale] duration-(--duration-color)";

/**
 * The pill used for primary actions (the "About me" of the hero and, smaller, of the footer): white on
 * black. On hover it turns dark grey; only the colour changes, easing evenly from one to the other.
 * Pressing it shrinks it a little, whole.
 * Inside `[data-held]` it stays in that state, without animating (see HeroActions).
 */
const sizes = {
  md: "text-button px-3.5 py-2.5",
  // On phones the small pill is the regular one: 26px is too little for a finger.
  sm: "text-button-sm px-3 py-1.5 max-md:text-button max-md:px-3.5 max-md:py-2.5",
};

export function PillLink({
  size = "md",
  className,
  children,
  ...props
}: ComponentPropsWithoutRef<typeof Link> & { size?: keyof typeof sizes }) {
  return (
    <Link className={cn(pill, sizes[size], className)} {...props}>
      {children}
    </Link>
  );
}
