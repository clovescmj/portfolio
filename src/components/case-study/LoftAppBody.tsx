import Image, { type StaticImageData } from "next/image";
import type { ReactNode } from "react";
import { Container } from "@/components/ui/Container";
import { UnderlineLink } from "@/components/ui/UnderlineLink";
import type { LoftAppBody as Content } from "@/content/case-studies/loft-app";
import { cn } from "@/lib/cn";
import { sectionDelay, sectionEnter } from "@/lib/enter";
import { DevicePrototype } from "./DevicePrototype";

/**
 * The body of the Loft app case study: the results up front, then each part says its point in
 * a large headline and shows it, with little running text in between.
 */
export function LoftAppBody({ content }: { content: Content }) {
  const { overview, summary, problem, vision, mvp, onboarding, evolution } = content;
  const { samples, files } = content;
  const { homeFeed, propertyFeedback } = evolution;

  return (
    <div className="@container">
      <Container className="flex flex-col gap-32 max-md:gap-20">
        {/* Who, what and the results, before any story. */}
        <section
          aria-label={overview.label}
          className={cn("flex flex-col gap-12", sectionEnter)}
          style={sectionDelay(0)}
        >
          <dl className="border-line gap-x-column grid grid-cols-2 gap-y-6 border-b pb-8 lg:grid-cols-4">
            {overview.facts.map(([term, value]) => (
              <div key={term} className="flex flex-col gap-1">
                <dt className="text-label text-ink-muted">{term}</dt>
                <dd className="text-block text-ink">{value}</dd>
              </div>
            ))}
          </dl>
          <ul className="gap-x-column grid grid-cols-2 gap-y-10 lg:grid-cols-4">
            {summary.stats.map((stat) => (
              <li key={stat.value + stat.label} className="flex flex-col gap-2">
                <span className="text-statement text-ink whitespace-nowrap">
                  {stat.value}
                </span>
                <span className="text-block text-ink">{stat.label}</span>
                {"caption" in stat && (
                  <span className="text-copy text-ink-muted">{stat.caption}</span>
                )}
              </li>
            ))}
          </ul>
        </section>

        <Chapter
          id="problem"
          step={1}
          eyebrow={problem.eyebrow}
          title={problem.title}
          text={problem.text}
        >
          <ul className="gap-x-column grid grid-cols-2 gap-y-8 lg:grid-cols-4">
            {problem.stats.map((stat) => (
              <li
                key={stat.label}
                className="bg-surface-control rounded-card flex flex-col gap-1 p-6"
              >
                <span className="text-statement text-ink">{stat.value}</span>
                <span className="text-label text-ink">{stat.label}</span>
                <span className="text-copy text-ink-muted">{stat.caption}</span>
              </li>
            ))}
          </ul>
          <ul className="gap-x-column grid gap-y-6 md:grid-cols-3">
            {problem.findings.map((item) => (
              <li
                key={item.title}
                className="border-line flex flex-col gap-2 border-t pt-4"
              >
                <h3 className="text-block text-ink">{item.title}</h3>
                <p className="text-body text-ink-muted text-pretty">{item.body}</p>
              </li>
            ))}
          </ul>
        </Chapter>
      </Container>

      {/* The vision, as the one dark moment of the page: the statement, then the two things
          it was built on. */}
      <section
        aria-labelledby="vision-title"
        className="bg-ink text-surface full-bleed my-32 py-24 max-md:my-20 max-md:py-16"
      >
        <Container>
          <div className="gap-x-column grid gap-y-12 md:grid-cols-6 md:gap-y-20">
            <div className="flex flex-col gap-4 md:col-span-4">
              <h2 id="vision-title" className="text-label text-surface-muted">
                {vision.title}
              </h2>
              <p className="text-statement text-balance">{vision.statement}</p>
            </div>
            <div className="rounded-card relative aspect-[635/900] w-full max-w-[20rem] overflow-hidden md:col-span-2 md:col-start-5 md:row-span-2 md:row-start-1 md:self-center md:justify-self-end xl:aspect-auto xl:max-w-none xl:self-stretch">
              <Image
                src={vision.image}
                alt={vision.alt}
                fill
                sizes="(min-width: 1280px) 500px, 320px"
                className="object-cover object-top"
              />
            </div>
            <div className="gap-x-column grid gap-y-12 md:col-span-4 md:grid-cols-4">
              <div className="flex flex-col gap-6 md:col-span-2">
                <h3 className="text-label text-surface-muted">
                  {vision.principlesTitle}
                </h3>
                <ul className="flex flex-col gap-3">
                  {vision.principles.map((principle) => (
                    <li key={principle} className="text-subsection">
                      {principle}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="flex flex-col gap-6 md:col-span-2">
                <h3 className="text-label text-surface-muted">{vision.searchTitle}</h3>
                <div className="flex flex-col gap-8">
                  {vision.search.map((group) => (
                    <div key={group.label} className="flex flex-col gap-3">
                      <h4 className="text-subsection">{group.label}</h4>
                      <ul className="flex flex-wrap gap-2">
                        {group.items.map((item) => (
                          <li
                            key={item}
                            className="bg-surface/10 text-copy rounded-pill px-3 py-1.5"
                          >
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <Container className="flex flex-col gap-32 max-md:gap-20">
        <Chapter
          id="mvp"
          step={2}
          eyebrow={mvp.eyebrow}
          title={mvp.title}
          text={mvp.text}
        >
          <Wide image={mvp.image} alt={mvp.alt} />
          <Panel>
            <div className="flex flex-col gap-6">
              <h3 className="text-subsection text-ink">{mvp.plan.title}</h3>
              <Wide image={mvp.plan.image} alt={mvp.plan.alt} />
            </div>
          </Panel>
        </Chapter>

        <Chapter
          id="onboarding"
          step={3}
          eyebrow={onboarding.eyebrow}
          title={onboarding.title}
          text={onboarding.text}
          media={
            <Image
              src={onboarding.screens.image}
              alt={onboarding.screens.alt}
              sizes="(min-width: 1440px) 861px, (min-width: 1024px) 65vw, 100vw"
              className="h-auto w-full"
            />
          }
        >
          <div className="flex flex-col gap-6">
            <h3 className="text-subsection text-ink">{onboarding.findings.title}</h3>
            <ul className="gap-x-column grid gap-y-6 md:grid-cols-4">
              {onboarding.findings.topics.map((topic) => (
                <li
                  key={topic.title}
                  className="border-line flex flex-col gap-2 border-t pt-4"
                >
                  {/* The tag keeps to the title's line without making it any taller. */}
                  <div className="flex flex-wrap items-center gap-2">
                    <h4 className="text-block text-ink">{topic.title}</h4>
                    {"tag" in topic && (
                      <span className="bg-surface-control text-copy text-ink rounded-pill -my-0.5 px-2.5 py-0.5">
                        Went to {topic.tag}
                      </span>
                    )}
                  </div>
                  <p className="text-body text-ink-muted text-pretty">{topic.body}</p>
                </li>
              ))}
            </ul>
          </div>
          {/* The turning point of the case: set apart, with a headline of its own. */}
          <div className="flex flex-col gap-10 pt-10 md:pt-20">
            <div className="gap-x-column grid gap-y-4 md:grid-cols-6">
              <p className="text-label text-ink-muted md:col-span-6">
                {onboarding.abTest.title}
              </p>
              <h3 className="text-statement text-ink text-balance md:col-span-3 min-[85rem]:col-span-2">
                {onboarding.abTest.headline}
              </h3>
              <p className="text-lead text-ink-muted text-pretty md:col-span-3 md:col-start-4 md:self-start">
                {onboarding.abTest.text}
              </p>
            </div>
            <Wide image={onboarding.abTest.image} alt={onboarding.abTest.alt} />
          </div>
        </Chapter>

        <Chapter
          id="evolution"
          step={4}
          eyebrow={evolution.eyebrow}
          title={evolution.title}
          align="start"
          media={
            <div className="gap-x-column grid gap-y-6 md:grid-cols-2">
              <Feature title={homeFeed.title} text={homeFeed.text}>
                <DevicePrototype {...homeFeed.prototype} />
              </Feature>
              <Feature title={propertyFeedback.title} text={propertyFeedback.text}>
                <DevicePrototype {...propertyFeedback.prototype} />
              </Feature>
            </div>
          }
        />

        {/* The screens on a dark ground: the title in columns 1–2, the images in 3–6. */}
        <section
          aria-labelledby="samples-title"
          className="bg-ink text-surface full-bleed py-24 max-md:py-16"
        >
          <Container className="gap-x-column grid gap-y-8 lg:grid-cols-6">
            <h2 id="samples-title" className="text-statement text-balance lg:col-span-2">
              {samples.title}
            </h2>
            <div className="gap-x-column grid gap-y-8 md:grid-cols-2 lg:col-span-4 lg:col-start-3">
              {samples.columns.map((shots, index) => (
                <div key={index} className="flex flex-col gap-8">
                  {shots.map((shot) => (
                    <Image
                      key={shot.alt}
                      src={shot.image}
                      alt={shot.alt}
                      sizes="(min-width: 1440px) 411px, (min-width: 1024px) 30vw, (min-width: 768px) 50vw, 100vw"
                      className="rounded-card h-auto w-full"
                    />
                  ))}
                </div>
              ))}
            </div>
          </Container>
        </section>

        <section
          aria-labelledby="files-title"
          className={cn("gap-x-column grid gap-y-10 lg:grid-cols-6", sectionEnter)}
          style={sectionDelay(5)}
        >
          <h2
            id="files-title"
            className="text-statement text-ink text-balance lg:col-span-2"
          >
            {files.title}
          </h2>
          <ul className="flex flex-col items-start gap-3 lg:col-span-4 lg:col-start-3">
            {files.links.map((link) => (
              <li key={link.href}>
                <UnderlineLink
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  size="lead"
                >
                  {link.label}
                  <span className="sr-only"> (opens in a new tab)</span>
                </UnderlineLink>
              </li>
            ))}
          </ul>
        </section>
      </Container>
    </div>
  );
}

/** A part of the story: what it is about, its point in large type, then the evidence. */
function Chapter({
  id,
  step,
  eyebrow,
  title,
  text,
  media,
  align = "center",
  children,
}: {
  id: string;
  step: number;
  eyebrow: string;
  title: string;
  text?: string;
  /** An opening picture: the heading and text then stack beside it, in columns 1–2. */
  media?: ReactNode;
  /** `start` for media taller than a picture: the heading stays level with its top. */
  align?: "center" | "start";
  children?: ReactNode;
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className={cn("flex flex-col gap-10", sectionEnter)}
      style={sectionDelay(step)}
    >
      {media ? (
        <div
          className={cn(
            "gap-x-column grid gap-y-10 lg:grid-cols-6",
            // The pictures have empty space at the foot: what follows comes up into it.
            align === "center" ? "lg:-mb-8 lg:items-center" : "lg:items-start",
          )}
        >
          <div className="flex flex-col gap-4 lg:col-span-2">
            <p className="text-label text-ink-muted">{eyebrow}</p>
            <h2 id={`${id}-title`} className="text-statement text-ink text-balance">
              {title}
            </h2>
            {text && <p className="text-lead text-ink-muted text-pretty">{text}</p>}
          </div>
          <div className="lg:col-span-4">{media}</div>
        </div>
      ) : (
        <div className="gap-x-column grid gap-y-4 md:grid-cols-6">
          <p className="text-label text-ink-muted md:col-span-6">{eyebrow}</p>
          <h2
            id={`${id}-title`}
            className="text-statement text-ink text-balance md:col-span-3 min-[85rem]:col-span-2"
          >
            {title}
          </h2>
          {text && (
            <p className="text-lead text-ink-muted text-pretty md:col-span-3 md:col-start-4 md:self-start">
              {text}
            </p>
          )}
        </div>
      )}
      {children}
    </section>
  );
}

/** The grey room a diagram is shown in. */
function Panel({ children }: { children: ReactNode }) {
  return <div className="bg-surface-control rounded-card p-4 md:p-10">{children}</div>;
}

/** A wide diagram, scrolling sideways where it would be too small to read. */
function Wide({ image, alt }: { image: StaticImageData; alt: string }) {
  return (
    <div className="overflow-x-auto">
      <Image
        src={image}
        alt={alt}
        sizes="(min-width: 1440px) 1312px, (min-width: 896px) 100vw, 896px"
        className="h-auto w-full min-w-[56rem]"
      />
    </div>
  );
}

function Feature({
  title,
  text,
  children,
}: {
  title: string;
  text: string;
  children: ReactNode;
}) {
  return (
    <div className="border-line rounded-card flex flex-col gap-6 border p-6">
      <div className="flex flex-col gap-2">
        <h3 className="text-subsection text-ink">{title}</h3>
        <p className="text-body text-ink-muted text-pretty">{text}</p>
      </div>
      <div className="mx-auto flex w-full max-w-[27.5rem] grow items-end">{children}</div>
    </div>
  );
}
