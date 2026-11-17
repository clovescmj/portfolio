import type { ComponentPropsWithoutRef } from "react";
import { cn } from "@/lib/cn";

/**
 * Small grey underlined link (hero and navbar). The underline is set exactly as
 * designed (position and thickness from the font, no skip-ink); on hover the text
 * turns black and the underline fades out.
 */
export function UnderlineLink({ className, ...props }: ComponentPropsWithoutRef<"a">) {
  return (
    <a
      className={cn(
        "text-meta text-ink-subtle ease-snappy hover:text-ink-strong focus-visible:text-ink-strong underline decoration-from-font transition-[color,text-decoration-color] duration-(--duration-hover) [text-decoration-skip-ink:none] [text-underline-position:from-font] hover:decoration-transparent focus-visible:decoration-transparent",
        className,
      )}
      {...props}
    />
  );
}
