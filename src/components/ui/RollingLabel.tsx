import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

const roll =
  "col-start-1 row-start-1 transition-transform duration-(--duration-roll) ease-roll in-data-held:transition-none";

/**
 * A button label that rolls when its parent (a `group`) is hovered or focused: the
 * current text slides up and out while a copy slides up into its place. Same recipe as
 * Motion's rolling-text button: two copies, moved with transforms only, on one even
 * ease-in-out. The parent must have `overflow-hidden`: it is the parent's edge that cuts
 * the text off, so the text travels all the way out of (and into) the button. The copy
 * is `aria-hidden` (screen readers read the label once) and both share one grid cell,
 * so the size never changes.
 */
export function RollingLabel({ children }: { children: ReactNode }) {
  return (
    <span className="grid">
      <span
        className={cn(
          roll,
          "group-hover:-translate-y-[200%] group-focus-visible:-translate-y-[200%] in-data-held:-translate-y-[200%]",
        )}
      >
        {children}
      </span>
      <span
        aria-hidden
        className={cn(
          roll,
          "translate-y-[200%] group-hover:translate-y-0 group-focus-visible:translate-y-0 in-data-held:translate-y-0",
        )}
      >
        {children}
      </span>
    </span>
  );
}
