import Image from "next/image";
import portrait from "@/assets/images/hero-portrait-full.jpg";
import { overlayAnchor } from "@/components/project/overlay/contract";
import { Container } from "@/components/ui/Container";
import { ProfileLinks } from "@/components/ui/ProfileLinks";
import { HERO_ID } from "./anchors";
import { HeroActions } from "./HeroActions";
import { site } from "@/content/site";
import { cn } from "@/lib/cn";
import { enterDelay } from "@/lib/enter";

/**
 * The About frame from `xl` up (below it, it is the home's). `--frame-h` is the height the photo grows to: that of two of
 * six columns at 342 × 409, never less than the home's 409 (`cqw` is the width inside the
 * hero's container). The frame is taller than that (660 / 497.5), so it shows more of the
 * photo below; `--zoom`, the photo's height against the frame's, says by how much.
 */
const ABOUT_FRAME = {
  "--frame-h":
    "max(25.5625rem, calc(((100cqw - 5 * var(--spacing-column)) / 3 + var(--spacing-column)) * 409 / 342))",
} as React.CSSProperties;

/**
 * The home's opening, and the About page's (`variant="page"`): there it takes the same
 * room, so nothing moves between the two, but its links are not shown, and it has ids of
 * its own because the home can be underneath. What the About page passes as `children`
 * sits right under the description, beside the portrait, which from `xl` is bigger, up to
 * 540px in the last three of six columns: frame and photo grow together (`AboutOverlay`
 * grows them from the home's).
 */
export function Hero({
  variant = "home",
  children,
}: {
  variant?: "home" | "page";
  children?: React.ReactNode;
}) {
  const home = variant === "home";
  // The entrance is the home's: About, loaded on its own, is simply there.
  const enter = home ? "motion-safe:animate-enter" : "";
  const titleId = home ? "hero-title" : "about-hero-title";

  return (
    <section
      id={home ? HERO_ID : undefined}
      aria-labelledby={titleId}
      className={home ? "scroll-fade-out" : undefined}
      {...overlayAnchor("hero")}
    >
      <Container
        className={cn(
          "@container grid items-start gap-10",
          home
            ? "md:grid-cols-[minmax(0,40.5rem)_minmax(0,21.375rem)] md:justify-between"
            : "md:gap-x-column md:grid-cols-6 md:grid-rows-[auto_1fr]",
        )}
      >
        {/* From `md` the text sets the height, with the same 48px (`12`) over and under
            it, and the portrait fills it: 409px at the designed width. The page puts the
            text at the same height, so it doesn't twitch as the page opens. */}
        <div
          className={cn(
            "flex flex-col gap-6",
            home ? "md:py-12" : "relative md:col-span-3 md:pt-12 md:max-xl:pb-12",
          )}
        >
          <h1
            id={titleId}
            className={`text-display text-ink ${enter}`}
            style={enterDelay(0)}
          >
            {site.hero.greeting}{" "}
            {/* the space keeps the accessible name "Hi! I'm Clóves." */}
            <br />
            {site.hero.intro}
          </h1>
          {/* As wide as three of the page's six columns, the About text column, on the
              home too, so the lines break in the same places in both. */}
          <p
            className={`text-lead text-ink-muted text-pretty md:max-w-[calc(50cqw-var(--spacing-column)/2)] ${enter}`}
            style={enterDelay(1)}
          >
            {site.description}
          </p>
          {/* `invisible` also takes the links out of the tab order and the a11y tree. */}
          {/* On the page, from `xl`, they hold no room, so what follows can come up to the
              description; below it they do, so the portrait is as tall as the home's. */}
          <HeroActions
            className={
              home
                ? undefined
                : "pointer-events-none invisible xl:absolute xl:top-full xl:mt-6"
            }
          >
            <nav aria-label="Profile links" className={enter} style={enterDelay(2)}>
              <ProfileLinks />
            </nav>
          </HeroActions>
        </div>
        {/* The room the portrait takes; what is inside is what the overlay moves. On the
            page from `xl`, where the frame is taller, its last 40px don't count
            (`-mb-10`), so it doesn't push what comes after the text further down. */}
        <div
          {...overlayAnchor("portrait")}
          className={cn(
            "relative aspect-[342/409] w-full md:aspect-auto md:self-stretch",
            !home &&
              "md:col-span-3 md:col-start-4 md:row-start-1 md:max-w-[21.375rem] md:justify-self-end xl:row-span-2 xl:-mb-10 xl:h-[calc(var(--frame-h)*660/497.5)] xl:max-w-[33.75rem] xl:self-start xl:[--zoom:0.7538]",
            enter,
          )}
          style={{ ...ABOUT_FRAME, ...enterDelay(1) }}
        >
          <div className="rounded-card absolute inset-0 overflow-hidden">
            {/* A window onto the full photo (1500 × 2000). At zoom 1 the frame's height is
                779 of its pixels, from 268 down (just above the cap), and the person, 816
                from the left, is in the middle. */}
            <Image
              src={portrait}
              alt={site.hero.portraitAlt}
              priority
              sizes="(min-width: 768px) 957px, 207vw"
              className="absolute top-0 left-1/2 h-[calc(256.74%*var(--zoom,1))] w-auto max-w-none -translate-x-[54.4%] -translate-y-[13.4%] grayscale"
            />
          </div>
        </div>
        {children && (
          <div
            {...overlayAnchor("below")}
            className="md:col-span-3 md:col-start-1 md:row-start-2 md:max-xl:-mt-[4.8125rem] xl:mt-8"
          >
            {children}
          </div>
        )}
      </Container>
    </section>
  );
}
