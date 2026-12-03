import { PageImage } from "@/components/ui/PageImage";
import portrait from "@/assets/images/hero-portrait-full.jpg";
import { overlayAnchor } from "@/components/project/overlay/contract";
import { Container } from "@/components/ui/Container";
import { ProfileLinks } from "@/components/ui/ProfileLinks";
import { HERO_ID } from "./anchors";
import { HeroActions } from "./HeroActions";
import { about } from "@/content/about";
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
      // More room at the top of the page on phones.
      className={cn("max-md:pt-6 max-md:in-data-sheet:pt-28", home && "scroll-fade-out")}
      {...overlayAnchor("hero")}
    >
      <Container
        className={cn(
          "max-md:in-data-sheet:gap-between-sections @container relative grid items-start gap-10 max-md:in-data-sheet:isolate",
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
            // Below `md` it starts lower, to give the portrait its height.
            "flex flex-col gap-6 max-md:pt-14 max-md:in-data-sheet:gap-4 max-md:in-data-sheet:pt-0",
            home ? "md:py-12" : "relative md:col-span-3 md:pt-12 md:max-xl:pb-12",
          )}
        >
          {/* The case hero's grey, from the top of the sheet to 24px under the text, edge to
              edge. */}
          {!home && (
            <div
              aria-hidden
              className="bg-hero-gradient -inset-x-gutter absolute -top-28 -bottom-6 -z-10 hidden max-md:in-data-sheet:block"
            />
          )}
          {/* In the phone's About sheet the opening is a case's hero: the page's name as its
              title and the description under it, with no portrait. */}
          <h1
            id={titleId}
            className={`text-display text-ink max-md:in-data-sheet:text-title max-md:in-data-sheet:tracking-normal max-md:in-data-sheet:text-balance ${enter}`}
            style={enterDelay(0)}
          >
            <span className={cn(!home && "max-md:in-data-sheet:hidden")}>
              {site.hero.greeting}{" "}
              {/* the space keeps the accessible name "Hi! I'm Clóves." */}
              <br />
              {site.hero.intro}
            </span>
            {!home && (
              <span className="hidden max-md:in-data-sheet:inline">{about.title}</span>
            )}
          </h1>
          {/* As wide as three of the page's six columns, the About text column, on the
              home too, so the lines break in the same places in both. */}
          <p
            className={`text-lead text-ink-muted max-md:in-data-sheet:text-body max-md:in-data-sheet:text-ink text-pretty md:max-w-[calc(50cqw-var(--spacing-column)/2)] ${enter}`}
            style={enterDelay(1)}
          >
            <span className={cn(!home && "max-md:in-data-sheet:hidden")}>
              {site.description}
            </span>
            {/* Under "About me" there is no "Hi! I'm Clóves.", so it speaks for itself. */}
            {!home && (
              <span className="hidden max-md:in-data-sheet:inline">
                {site.description.replace(/^A /, "I'm a ")}
              </span>
            )}
          </p>
          {/* `invisible` also takes the links out of the tab order and the a11y tree. */}
          {/* On the page, from `xl`, they hold no room, so what follows can come up to the
              description; below it they do, so the portrait is as tall as the home's. */}
          <HeroActions
            className={
              home
                ? undefined
                : "pointer-events-none invisible max-md:in-data-sheet:hidden xl:absolute xl:top-full xl:mt-6"
            }
          >
            <nav aria-label="Profile links" className={enter} style={enterDelay(2)}>
              {/* On phones the button stays left and the links go to the right edge. */}
              <ProfileLinks className="max-md:justify-between" />
            </nav>
          </HeroActions>
        </div>
        {/* The room the portrait takes; what is inside is what the overlay moves. Below `md`
            it is a small upright frame in the top right corner, up in the room above the hero,
            clear of the heading's second line. On the page from `xl`, where the frame is
            taller, its last 40px don't count (`-mb-10`), so it doesn't push what comes after
            the text further down. */}
        <div
          {...overlayAnchor("portrait")}
          className={cn(
            "max-md:right-gutter max-md:absolute max-md:-top-17 max-md:h-36 max-md:w-30 md:relative md:w-full md:self-stretch",
            "max-md:in-data-sheet:hidden",
            !home &&
              "md:col-span-3 md:col-start-4 md:row-start-1 md:max-w-[21.375rem] md:justify-self-end xl:row-span-2 xl:-mb-10 xl:h-[calc(var(--frame-h)*660/497.5)] xl:max-w-[33.75rem] xl:self-start xl:[--zoom:0.7538]",
            enter,
          )}
          style={{ ...ABOUT_FRAME, ...enterDelay(1) }}
        >
          <div className="rounded-card absolute inset-0 overflow-hidden">
            {/* A window onto the full photo (1500 × 2000). At zoom 1 the frame's height is
                779 of its pixels, from 268 down (just above the cap), and the person, 816
                from the left, is in the middle. In the small frame it closes in on the
                face and shoulders: 609 pixels, from 260 down, centred on 790. */}
            <PageImage
              src={portrait}
              alt={site.hero.portraitAlt}
              priority
              sizes="(min-width: 768px) 957px, 360px"
              className="absolute top-0 left-1/2 h-[calc(256.74%*var(--zoom,1))] w-auto max-w-none -translate-x-[54.4%] -translate-y-[13.4%] grayscale max-md:h-[328%] max-md:-translate-x-[52.7%] max-md:-translate-y-[13%]"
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
