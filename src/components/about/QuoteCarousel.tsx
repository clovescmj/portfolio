"use client";

import { Dots, spotlight, useSnapCarousel } from "@/components/case-study/carousel";
import { UnderlineLink } from "@/components/ui/UnderlineLink";
import { cn } from "@/lib/cn";

type Quote = { quote: string; name: string; role: string; linkedin: string };

/** One recommendation at a time in the middle of a dark band, the next ones at the sides. */
export function QuoteCarousel({ quotes }: { quotes: readonly Quote[] }) {
  const { scroller, active, show } = useSnapCarousel();

  return (
    <div className="flex flex-col items-center gap-10">
      <div
        ref={scroller}
        role="region"
        aria-label="Recommendations"
        tabIndex={0}
        className="full-bleed relative snap-x snap-mandatory [scrollbar-width:none] overflow-x-auto px-(--slide-room) [--slide-room:6cqw] md:[--slide-room:calc((100cqw-min(70cqw,52rem))/2)] [&::-webkit-scrollbar]:hidden"
      >
        <ul className="flex w-max gap-5">
          {quotes.map((item, index) => (
            <li
              key={item.name}
              className="spotlight-track w-[88cqw] shrink-0 snap-center md:w-[min(70cqw,52rem)]"
            >
              <figure
                className={cn(
                  "flex h-full flex-col items-center justify-between gap-8 px-2 text-center",
                  spotlight(index, active),
                )}
              >
                <blockquote className="text-subsection text-pretty">
                  <p>“{item.quote}”</p>
                </blockquote>
                <figcaption className="flex flex-col items-center gap-1">
                  <UnderlineLink
                    href={item.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    size="body"
                    tone="dark"
                    title="View LinkedIn profile"
                  >
                    {item.name}
                  </UnderlineLink>
                  <span className="text-copy text-surface-muted">{item.role}</span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
      <Dots
        keys={quotes.map((item) => item.name)}
        active={active}
        onShow={show}
        label="recommendation"
      />
    </div>
  );
}
