import Image from "next/image";
import { UnderlineLink } from "@/components/ui/UnderlineLink";
import { about } from "@/content/about";
import { cn } from "@/lib/cn";
import { sectionDelay, sectionEnter } from "@/lib/enter";

const grid = "grid gap-y-8 md:grid-cols-6 md:gap-x-column";
const sectionTitle = "text-section text-ink";
const subsectionTitle = "text-subsection text-ink"; // the case's h3
const itemTitle = "text-block text-ink";
const copy = "text-body text-ink text-pretty";

/**
 * The introduction, under the hero's description: what Clóves does, titled like the
 * page's other sections.
 */
export function AboutIntro() {
  return (
    <div className={cn("flex flex-col gap-6", sectionEnter)} style={sectionDelay(0)}>
      <h2 className={sectionTitle}>{about.expertise.title}</h2>
      <ul className="flex list-disc flex-col gap-1 pl-5">
        {about.expertise.items.map((item) => (
          <li key={item} className={copy}>
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

/**
 * The rest of it, laid out the way the v3 portfolio's About page is: the same six columns,
 * order and grouping, in this site's type and colour.
 */
export function AboutContent() {
  const { achievements, experience, quote, recommendations, beyondWork } = about;
  const [firstWord, ...otherWords] = quote.text.split(" ");

  return (
    <div className="gap-between-sections flex flex-col">
      <section
        aria-labelledby="about-achievements"
        className={cn("flex flex-col gap-6", sectionEnter)}
        style={sectionDelay(1)}
      >
        <h2 id="about-achievements" className={sectionTitle}>
          {achievements.title}
        </h2>
        {/* Under the title, one per two columns of the page's six. */}
        <div className={grid}>
          {achievements.items.map((item) => (
            <div key={item.company} className="flex flex-col gap-2 md:col-span-2">
              <h3 className={subsectionTitle}>{item.company}</h3>
              <p className={copy}>
                {item.body.map((run) =>
                  typeof run === "string" ? (
                    run
                  ) : (
                    <strong key={run[1]} className="font-bold">
                      {run[1]}
                    </strong>
                  ),
                )}
              </p>
            </div>
          ))}
        </div>
      </section>

      <div className={cn(grid, "items-center", sectionEnter)} style={sectionDelay(2)}>
        <section
          aria-labelledby="about-experience"
          className="flex flex-col gap-3 md:col-span-3"
        >
          <h2 id="about-experience" className={sectionTitle}>
            {experience.title}
          </h2>
          <ul className="divide-line flex flex-col divide-y">
            {experience.items.map((entry) => (
              <li key={entry.company} className="gap-x-column grid grid-cols-3 py-3">
                <div className="flex flex-col gap-0.5">
                  <p className="text-meta text-ink-muted">{entry.years}</p>
                  <p className={itemTitle}>{entry.company}</p>
                </div>
                <p className={cn(copy, "col-span-2 self-end")}>{entry.role}</p>
              </li>
            ))}
          </ul>
        </section>
        {/* Stacked on phones, it stands apart: 80 on each side (the grid's 32 above and the
            page's 48 below, plus these). */}
        <figure className="relative isolate flex flex-col gap-3 max-md:mt-12 max-md:mb-8 md:col-span-3 md:col-start-4">
          <blockquote className="text-statement max-md:text-title text-ink text-balance md:w-full md:max-w-[33.125rem] md:self-end md:text-right">
            <p>
              {/* The mark hangs on the first word, behind it, wherever the lines break. */}
              <span className="relative">
                <Image
                  src={quote.mark}
                  alt=""
                  width={90}
                  height={78}
                  className="absolute -top-4 -left-3 -z-10 max-w-none md:-left-14"
                />
                {firstWord}
              </span>{" "}
              {otherWords.join(" ")}
            </p>
          </blockquote>
          <figcaption className="text-body text-ink-muted text-pretty md:text-right">
            — {quote.author}
          </figcaption>
        </figure>
      </div>

      <section
        aria-labelledby="about-recommendations"
        className={cn("flex flex-col gap-6", sectionEnter)}
        style={sectionDelay(3)}
      >
        <h2 id="about-recommendations" className={sectionTitle}>
          {recommendations.title}
        </h2>
        {/* A grid of eight, two each. On narrow screens they scroll sideways, edge to edge,
            and settle one at a time on the page's margin. The empty room after the last one
            (`after`, with the padding and the gap: a quarter plus the margin) lets it get
            there too. */}
        <ul className="gap-column max-md:-mx-gutter max-md:px-gutter max-md:scroll-px-gutter flex snap-x snap-mandatory overflow-x-auto pb-1 max-md:[scrollbar-width:none] max-md:after:w-[calc(25%-var(--spacing-column))] max-md:after:shrink-0 max-md:after:content-[''] md:grid md:grid-cols-8">
          {recommendations.items.map((item) => (
            <li
              key={item.name}
              className="w-[75%] shrink-0 snap-start md:col-span-2 md:w-auto"
            >
              <figure className="flex h-full flex-col justify-between gap-8">
                <blockquote className={copy}>
                  <p>“{item.quote}”</p>
                </blockquote>
                <figcaption className="flex flex-col items-start">
                  <span className={itemTitle}>{item.name}</span>
                  {/* On phones, 14, as the links of the hero and footer. */}
                  <span className="text-meta text-ink max-md:mb-1 max-md:text-(length:--text-button)">
                    {item.role}
                  </span>
                  <UnderlineLink
                    className="max-md:text-(length:--text-button)"
                    href={item.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${item.name} on LinkedIn`}
                  >
                    LinkedIn
                  </UnderlineLink>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </section>

      <section
        aria-labelledby="about-beyond"
        className={cn(
          "border-line pt-between-sections flex flex-col gap-6 border-t",
          sectionEnter,
        )}
        style={sectionDelay(4)}
      >
        <h2 id="about-beyond" className={sectionTitle}>
          {beyondWork.title}
        </h2>
        <div className={grid}>
          <div className="flex flex-col gap-4 md:col-span-3">
            <p className={copy}>
              You’ll find me being a dad, going to shows, running a{" "}
              <UnderlineLink
                href={beyondWork.label.href}
                target="_blank"
                rel="noopener noreferrer"
                size="body"
              >
                {beyondWork.label.text}
              </UnderlineLink>
              , and designing artwork for bands and concerts.
            </p>
            <p className={copy}>
              Following that passion for music, I also built{" "}
              <UnderlineLink
                href={beyondWork.extension.href}
                target="_blank"
                rel="noopener noreferrer"
                size="body"
              >
                {beyondWork.extension.text}
              </UnderlineLink>
              , a Chrome extension that searches your collection for related tracks and
              creates a new playlist every day.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
