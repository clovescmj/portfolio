import Link from "next/link";
import type { ComponentPropsWithoutRef } from "react";
import { cn } from "@/lib/cn";
import { RollingLabel } from "./RollingLabel";

const pill =
  "group bg-surface-control text-ink rounded-card ease-roll hover:bg-ink hover:text-surface focus-visible:bg-ink focus-visible:text-surface in-data-held:bg-ink in-data-held:text-surface in-data-held:transition-[scale] active:scale-95 active:duration-(--duration-press) overflow-hidden whitespace-nowrap transition-[color,background-color,scale] duration-(--duration-roll)";

/**
 * The grey pill used for primary actions (the "About me" of the hero and, smaller, of the footer). On hover it turns
 * black and its label rolls (see RollingLabel); colour and roll share one timing.
 * Pressing it shrinks it a little, whole.
 * Inside `[data-held]` it stays in that state, without animating (see HeroActions).
 */
const sizes = {
  md: "text-button px-3.5 py-2.5",
  sm: "text-button-sm px-3 py-1.5",
};

export function PillLink({
  size = "md",
  className,
  children,
  ...props
}: ComponentPropsWithoutRef<typeof Link> & { size?: keyof typeof sizes }) {
  return (
    <Link className={cn(pill, sizes[size], className)} {...props}>
      <RollingLabel>{children}</RollingLabel>
    </Link>
  );
}
