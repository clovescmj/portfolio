import type { ComponentPropsWithRef } from "react";
import { cn } from "@/lib/cn";

/**
 * The look of an underlined link, small by default (see `size`). The underline is set
 * exactly as designed (position and thickness from the font, no skip-ink) and faint, so it
 * marks the link without competing with the text; on hover it fades out and the text
 * changes colour. Grey turning black on light surfaces; on ink ones (`tone="dark"`) the
 * reverse, white turning grey. Exported for what can't be an `UnderlineLink` itself (the
 * router's `Link`).
 */
export const underlineLink = (
  size: "meta" | "body" | "lead" = "meta",
  tone: "light" | "dark" = "light",
) =>
  cn(
    { meta: "text-meta", body: "text-body", lead: "text-lead" }[size],
    {
      light:
        "text-ink-muted hover:text-ink focus-visible:text-ink decoration-surface-card-from",
      dark: "text-surface hover:text-surface-muted focus-visible:text-surface-muted decoration-surface-outline",
    }[tone],
    "ease-in-out underline decoration-from-font underline-offset-1 transition-[color,text-decoration-color] duration-(--duration-color) [text-decoration-skip-ink:none] [text-underline-position:from-font] hover:decoration-transparent focus-visible:decoration-transparent",
  );

export function UnderlineLink({
  className,
  size = "meta",
  tone = "light",
  ...props
}: ComponentPropsWithRef<"a"> & {
  /** `body` when the link sits in, or beside, body text; `lead` beside lead text. */
  size?: "meta" | "body" | "lead";
  tone?: "light" | "dark";
}) {
  return <a className={cn(underlineLink(size, tone), className)} {...props} />;
}
