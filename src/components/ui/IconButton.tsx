import Link from "next/link";
import type { ComponentPropsWithoutRef } from "react";
import { cn } from "@/lib/cn";

/**
 * Round icon button. Hover: only the round background grows (4px on every side,
 * 40px → 48px); the icon stays the same size. The background is its own layer behind
 * the icon (`before:`), scaled with a transform, so nothing around the button moves.
 * Hovering eases in; pressing takes it back to its size, and a button marked
 * `data-settled` (set it when the click leads away) stays at that size instead of
 * growing again under the pointer.
 *
 * `IconButton` is a `<button>`; `IconButtonLink` is the same thing as a link. Both need
 * an `aria-label` (the icon has none).
 */
const iconButton =
  "text-ink relative isolate grid size-10 cursor-pointer place-items-center rounded-pill " +
  "before:absolute before:inset-0 before:-z-10 before:rounded-pill before:bg-surface-control before:content-[''] " +
  "pointer-coarse:after:absolute pointer-coarse:after:-inset-0.5 pointer-coarse:after:content-[''] " +
  "before:transition-[scale,background-color] before:duration-(--duration-hover) before:ease-snappy " +
  "hover:before:scale-120 hover:before:bg-surface " +
  "active:before:scale-100 active:before:duration-(--duration-press) " +
  "data-[settled]:before:scale-100! data-[settled]:before:duration-(--duration-press)";

/**
 * For a wrapper of an icon button that floats over content: a light shadow that opens up
 * on hover, as if the button were lifted. It sits on the round background, so it grows with it.
 */
export const floatingShadow =
  "*:before:shadow-float *:hover:before:shadow-float-hover *:before:transition-[scale,background-color,box-shadow]!";

type WithLabel = { "aria-label": string };

export function IconButton({
  className,
  ...props
}: ComponentPropsWithoutRef<"button"> & WithLabel) {
  return <button type="button" className={cn(iconButton, className)} {...props} />;
}

export function IconButtonLink({
  className,
  ...props
}: ComponentPropsWithoutRef<typeof Link> & WithLabel) {
  return <Link className={cn(iconButton, className)} {...props} />;
}
