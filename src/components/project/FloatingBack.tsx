"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { Container } from "@/components/ui/Container";
import { floatingShadow } from "@/components/ui/IconButton";
import { cn } from "@/lib/cn";

/**
 * Keeps a way out at hand on a long page: `fold` (the hero, which has its own back
 * control) is shown as is, and once the page has been scrolled `--spacing-back-reveal`
 * (85% of the screen's height) from its top a second copy of that control (`back`) comes
 * in, fixed at the top left. So it comes in at the same point on every page. Hidden, it
 * is out of the tab order. The page must be `relative`: the distance is measured from its
 * top.
 *
 * It slides in solid from past the top edge (7rem up clears the lowest of the places it
 * stops at), and leaves the same way. On phones it takes longer, on an even curve: the
 * snappy one covers most of the way at once, too quick to be seen on a small screen.
 *
 * `in-[[inert]]:*`: with another overlay on top (About over a case), the button
 * underneath would show above the sheet, so it fades out, and back in afterwards.
 *
 * `in-data-closing:hidden`: the overlay scrolls back to the top and animates away when it
 * closes, and the floating copy must not linger over that (see the overlays' `close`).
 */
export function FloatingBack({
  fold,
  back,
  top = "top-4 md:top-12",
}: {
  fold: ReactNode;
  back: ReactNode;
  /** The floating copy's distance from the top of the window: the same as `fold`'s
      control, so it comes back where it was. The default is a project's (ProjectHeader). */
  top?: string;
}) {
  const reach = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = reach.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry) setShown(!entry.isIntersecting);
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <>
      {/* An unseen measure of that distance; it works for the window's scroll and for an
          overlay's alike. It spans the page: the observer sees an overlay's clip, and a
          sliver at the edge would fall outside the frame while it opens. */}
      <div
        ref={reach}
        aria-hidden
        className="h-back-reveal pointer-events-none invisible absolute inset-x-0 top-0"
      />
      {fold}
      <div
        className={cn(
          "z-floating ease-snappy pointer-events-none fixed inset-x-0 transition-[opacity,visibility] duration-(--duration-slide) in-data-closing:hidden in-[[inert]]:invisible in-[[inert]]:opacity-0 motion-reduce:transition-none",
          top,
        )}
      >
        <Container>
          <div
            data-floating-back
            className={cn(
              "ease-snappy w-fit transition-[opacity,translate,visibility] duration-(--duration-slide) motion-reduce:transition-none max-md:duration-700 max-md:ease-in-out",
              floatingShadow,
              shown ? "pointer-events-auto" : "invisible -translate-y-28",
            )}
          >
            {back}
          </div>
        </Container>
      </div>
    </>
  );
}
