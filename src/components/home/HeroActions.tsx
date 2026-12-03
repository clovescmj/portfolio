"use client";

import { overlayAnchor } from "@/components/project/overlay/contract";
import { isPhone } from "@/lib/motion";

/**
 * The hero's button and links. Clicking through to About holds the button as it looks
 * under the pointer (`data-held`, see PillLink). `AboutOverlay` hands that on to the copy
 * it fades out, so the colour doesn't animate a second time at the hand-over.
 */
export function HeroActions({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div
      {...overlayAnchor("actions")}
      className={className}
      onClick={(event) => {
        // A click that opens a new tab leaves this page as it is.
        const newTab = event.metaKey || event.ctrlKey || event.shiftKey || event.altKey;
        // On phones the page only fades, so the button isn't held in its hover state under it.
        if (newTab || isPhone() || !(event.target as Element).closest('a[href="/about"]'))
          return;
        event.currentTarget.setAttribute("data-held", "");
      }}
    >
      {children}
    </div>
  );
}
