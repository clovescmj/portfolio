import { PageImage } from "@/components/ui/PageImage";
import { Chapter, DarkBand, StoryColumn } from "@/components/case-study/story";
import { UnderlineLink } from "@/components/ui/UnderlineLink";
import { about } from "@/content/about";
import { cn } from "@/lib/cn";
import { sectionDelay, sectionEnter } from "@/lib/enter";
import { QuoteCarousel } from "./QuoteCarousel";

/** What Clóves does, under the hero's description. */
export function AboutIntro() {
  return (
    // Closer to the description than the hero leaves what follows it (not in the phone's
    // sheet, which has its own opening).
    <section
      aria-labelledby="about-expertise"
      className={cn("-mt-8 flex flex-col gap-6 max-md:in-data-sheet:mt-0", sectionEnter)}
      style={sectionDelay(0)}
    >
      <h2 id="about-expertise" className="text-subsection text-ink">
        {about.expertise.title}
      </h2>
      <ul className="flex flex-col gap-4">
        {about.expertise.items.map((item) => (
          <li
            key={item}
            className="border-line text-body text-ink border-t pt-4 text-pretty"
          >
            {item}
          </li>
        ))}
      </ul>
    </section>
  );
}

/**
 * The rest of it, built from the parts of the story case studies. The page around it must
 * be a `@container`, for the full-width band and carousel.
 */
export function AboutContent() {
  const { achievements, experience, quote, recommendations, beyondWork } = about;

  return (
    <>
      <StoryColumn>
        <Chapter id="about-achievements" step={1} title={achievements.title}>
          <ul className="gap-x-column grid gap-y-6 md:grid-cols-3">
            {achievements.items.map((item) => (
              <li
                key={item.company}
                className="bg-surface-control rounded-card flex flex-col gap-6 p-8"
              >
                <p className="flex flex-col gap-1">
                  <span className="text-title-sm text-ink">{item.value}</span>
                  <span className="text-block text-ink">{item.label}</span>
                </p>
                <div className="flex flex-col gap-2">
                  <h3 className="text-label text-ink">{item.company}</h3>
                  <p className="text-body text-ink-muted text-pretty">{item.body}</p>
                </div>
              </li>
            ))}
          </ul>
        </Chapter>

        <Chapter
          id="about-experience"
          step={2}
          title={experience.title}
          align="start"
          media={
            <ul className="flex flex-col">
              {experience.items.map((entry) => (
                <li
                  key={entry.company}
                  className="border-line gap-x-column grid gap-y-1 border-t py-5 md:grid-cols-4"
                >
                  <p className="text-label text-ink-muted">{entry.years}</p>
                  <p className="text-subsection text-ink">{entry.company}</p>
                  <p className="text-body text-ink-muted md:col-span-2">{entry.role}</p>
                </li>
              ))}
            </ul>
          }
        />
      </StoryColumn>

      <DarkBand
        labelledBy="about-recommendations-title"
        spaced
        className="flex flex-col gap-16 max-md:gap-10"
      >
        <h2 id="about-recommendations-title" className="text-statement text-center">
          {recommendations.title}
        </h2>
        <QuoteCarousel quotes={recommendations.items} />
      </DarkBand>

      <StoryColumn>
        <figure className="relative isolate flex flex-col items-center gap-4 text-center">
          <PageImage src={quote.mark} alt="" width={90} height={78} />
          <blockquote className="text-statement text-ink max-w-[44rem] text-balance">
            <p>{quote.text}</p>
          </blockquote>
          <figcaption className="text-body text-ink-muted">— {quote.author}</figcaption>
        </figure>

        <section
          aria-labelledby="about-beyond-title"
          className={cn(
            "border-line gap-x-column grid gap-y-10 border-t pt-16 lg:grid-cols-6",
            sectionEnter,
          )}
          style={sectionDelay(3)}
        >
          <h2
            id="about-beyond-title"
            className="text-statement text-ink text-balance lg:col-span-2"
          >
            {beyondWork.title}
          </h2>
          <div className="text-lead text-ink-muted flex max-w-[40rem] flex-col gap-4 lg:col-span-4 lg:col-start-3">
            <p>
              You’ll find me being a dad, going to shows, running an{" "}
              <UnderlineLink
                href={beyondWork.label.href}
                target="_blank"
                rel="noopener noreferrer"
                size="lead"
                hitArea={false}
              >
                {beyondWork.label.text}
              </UnderlineLink>
              , and designing artwork for bands and concerts.
            </p>
            <p>
              Following that passion for music, I also built{" "}
              <UnderlineLink
                href={beyondWork.extension.href}
                target="_blank"
                rel="noopener noreferrer"
                size="lead"
                hitArea={false}
              >
                {beyondWork.extension.text}
              </UnderlineLink>
              , a Chrome extension that searches your collection for related tracks and
              creates a new playlist every day.
            </p>
          </div>
        </section>
      </StoryColumn>
    </>
  );
}
