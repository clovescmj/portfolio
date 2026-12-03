import type { ComponentPropsWithRef } from "react";
import { cn } from "@/lib/cn";

/**
 * The look of a grey underlined link, small by default (see `size`). The underline is set
 * exactly as designed (position and thickness from the font, no skip-ink) and a light
 * grey, so it marks the link without competing with the text; on hover the text turns
 * black and the underline fades out. Exported for what can't be an `UnderlineLink` itself
 * (the router's `Link`).
 */
export const underlineLink = (size: "meta" | "body" | "lead" = "meta") =>
  cn(
    { meta: "text-meta", body: "text-body", lead: "text-lead" }[size],
    "text-ink-muted ease-in-out hover:text-ink focus-visible:text-ink decoration-surface-card-from underline decoration-from-font underline-offset-1 transition-[color,text-decoration-color] duration-(--duration-color) [text-decoration-skip-ink:none] [text-underline-position:from-font] hover:decoration-transparent focus-visible:decoration-transparent",
  );

export function UnderlineLink({
  className,
  size = "meta",
  ...props
}: ComponentPropsWithRef<"a"> & {
  /** `body` when the link sits in, or beside, body text; `lead` beside lead text. */
  size?: "meta" | "body" | "lead";
}) {
  return <a className={cn(underlineLink(size), className)} {...props} />;
}
