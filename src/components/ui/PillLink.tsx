import type { ComponentPropsWithoutRef } from "react";
import { cn } from "@/lib/cn";
import { RollingLabel } from "./RollingLabel";

/**
 * The grey pill button used for primary links (hero "About me", navbar). On hover it
 * turns black and its label rolls (see RollingLabel); colour and roll share one timing.
 */
export function PillLink({
  className,
  children,
  ...props
}: ComponentPropsWithoutRef<"a">) {
  return (
    <a
      className={cn(
        "group bg-surface-pill text-button text-ink-pill rounded-card ease-roll hover:bg-ink-strong hover:text-surface focus-visible:bg-ink-strong focus-visible:text-surface overflow-hidden px-3.5 py-2.5 whitespace-nowrap transition-colors duration-(--duration-roll)",
        className,
      )}
      {...props}
    >
      <RollingLabel>{children}</RollingLabel>
    </a>
  );
}
