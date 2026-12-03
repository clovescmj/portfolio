"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/cn";

/**
 * A live prototype drawn at 80% so more of it shows at once, with a tagged cursor resting
 * on one of its fields to say it can be used. The cursor comes in once, when the prototype
 * is on screen, and fades away for good as soon as the visitor touches the prototype. `src` must be on this site: the field is found, and
 * the first interaction heard, inside the frame's own document.
 */
export function PrototypeFrame({
  src,
  title,
  hintTarget,
  small = false,
}: {
  src: string;
  title: string;
  /** CSS selector, inside the prototype, of the field the cursor points at. */
  hintTarget: string;
  /** Drawn at 70% instead, for a narrower box. */
  small?: boolean;
}) {
  const frame = useRef<HTMLIFrameElement>(null);
  const [point, setPoint] = useState<{ x: number; y: number } | null>(null);
  const [used, setUsed] = useState(false);
  const [seen, setSeen] = useState(false);
  const [faded, setFaded] = useState(false);

  // Hold the cursor's entrance until there is someone to watch it.
  useEffect(() => {
    const iframe = frame.current;
    if (!iframe) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        setSeen(true);
        observer.disconnect();
      },
      { threshold: 0.5 },
    );
    observer.observe(iframe);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const iframe = frame.current;
    if (!iframe || used) return;
    let request = 0;
    let doc: Document | null = null;
    const dismiss = () => setUsed(true);
    const events = ["pointerdown", "keydown", "focusin"] as const;

    // Where the middle of the field falls in this page, through the frame's scale.
    const measure = () => {
      const field = doc?.querySelector(hintTarget);
      if (!field) return;
      const box = field.getBoundingClientRect();
      const scale = iframe.getBoundingClientRect().width / iframe.offsetWidth;
      setPoint({
        x: (box.left + box.width / 2) * scale,
        y: (box.top + box.height / 2) * scale,
      });
    };
    const schedule = () => {
      cancelAnimationFrame(request);
      request = requestAnimationFrame(measure);
    };

    const detach = () => {
      events.forEach((name) => doc?.removeEventListener(name, dismiss));
      doc?.defaultView?.removeEventListener("resize", schedule);
    };
    // The prototype may already be there, or arrive later (it loads lazily).
    const attach = () => {
      detach();
      doc = iframe.contentDocument;
      if (!doc?.querySelector(hintTarget)) return;
      events.forEach((name) => doc?.addEventListener(name, dismiss));
      doc.defaultView?.addEventListener("resize", schedule);
      doc.fonts.ready.then(schedule);
      schedule();
    };

    iframe.addEventListener("load", attach);
    attach();
    return () => {
      iframe.removeEventListener("load", attach);
      cancelAnimationFrame(request);
      detach();
    };
  }, [hintTarget, used]);

  return (
    <>
      <iframe
        // Chrome on iOS writes its own attribute on iframes before React loads.
        suppressHydrationWarning
        ref={frame}
        src={src}
        title={title}
        loading="lazy"
        className={cn(
          "absolute top-0 left-0 origin-top-left border-0",
          small ? "h-[142.857%] w-[142.857%] scale-70" : "h-[125%] w-[125%] scale-80",
        )}
      />
      {point && seen && !faded && (
        <span
          aria-hidden="true"
          data-hint
          className={cn(
            "ease-snappy pointer-events-none absolute transition-opacity duration-(--duration-slide)",
            used && "opacity-0",
          )}
          // Once it has faded away, take it out (and its ring animation with it).
          onTransitionEnd={(event) => {
            if (used && event.target === event.currentTarget) setFaded(true);
          }}
          style={{ left: point.x, top: point.y }}
        >
          <span className="border-ink/50 bg-ink/10 motion-safe:animate-tap-ring rounded-pill absolute -top-5 -left-5 size-10 border-2 opacity-0" />
          {/* The cursor and its name tag, like another person on a shared Figma file. The tip
              of the arrow sits on the point. */}
          <span className="motion-safe:animate-cursor-arrive absolute top-0 left-0">
            <svg
              viewBox="0 0 24 24"
              className="absolute -top-1 -left-1 size-8 max-w-none drop-shadow-md"
            >
              <path
                d="M3 3l16.5 6.4-7.4 2.7-2.7 7.4z"
                className="fill-ink stroke-surface"
                strokeWidth="1.5"
                strokeLinejoin="round"
              />
            </svg>
            <span className="bg-ink text-meta text-surface absolute top-5 left-4 rounded-sm px-2 py-1 font-medium whitespace-nowrap shadow-md">
              Interactive prototype
            </span>
          </span>
        </span>
      )}
    </>
  );
}
