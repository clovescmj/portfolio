import Image from "next/image";
import type { ReactNode } from "react";
import type { LoftAppBody as Content } from "@/content/case-studies/loft-app";
import { DevicePrototype } from "./DevicePrototype";
import {
  BigStats,
  Chapter,
  DarkBand,
  Group,
  Headline,
  MediaImage,
  Overview,
  Points,
  SetApart,
  StoryColumn,
  StoryFiles,
  WideImage,
} from "./story";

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
      <StoryColumn>
        {/* Who, what and the results, before any story. */}
        <Overview label={overview.label} facts={overview.facts}>
          <BigStats
            items={summary.stats}
            className="grid-cols-2 gap-y-10 lg:grid-cols-4"
          />
        </Overview>

        <Chapter
          id="problem"
          step={1}
          eyebrow={problem.eyebrow}
          title={problem.title}
          text={problem.text}
          narrow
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
          <Points items={problem.findings} columns={3} />
        </Chapter>
      </StoryColumn>

      {/* The vision, as the one dark moment of the page: the statement, then the two things
          it was built on. */}
      <DarkBand labelledBy="vision-title" spaced>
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
              <h3 className="text-label text-surface-muted">{vision.principlesTitle}</h3>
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
                          className="bg-surface-tint text-copy rounded-pill px-3 py-1.5"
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
      </DarkBand>

      <StoryColumn>
        <Chapter
          id="mvp"
          step={2}
          eyebrow={mvp.eyebrow}
          title={mvp.title}
          text={mvp.text}
          narrow
        >
          <WideImage image={mvp.image} alt={mvp.alt} />
          <Panel>
            <Group title={mvp.plan.title}>
              <WideImage image={mvp.plan.image} alt={mvp.plan.alt} />
            </Group>
          </Panel>
        </Chapter>

        <Chapter
          id="onboarding"
          step={3}
          eyebrow={onboarding.eyebrow}
          title={onboarding.title}
          text={onboarding.text}
          media={
            <MediaImage image={onboarding.screens.image} alt={onboarding.screens.alt} />
          }
        >
          <Group title={onboarding.findings.title}>
            <Points
              items={onboarding.findings.topics.map((topic) => ({
                title: topic.title,
                body: topic.body,
                tag: "tag" in topic ? `Went to ${topic.tag}` : undefined,
              }))}
              columns={4}
              level="h4"
            />
          </Group>
          {/* The turning point of the case: set apart, with a headline of its own. */}
          <SetApart>
            <Headline
              eyebrow={onboarding.abTest.title}
              title={onboarding.abTest.headline}
              level="h3"
              narrow
              text={onboarding.abTest.text}
            />
            <WideImage image={onboarding.abTest.image} alt={onboarding.abTest.alt} />
          </SetApart>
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
        <DarkBand
          labelledBy="samples-title"
          className="gap-x-column grid gap-y-8 lg:grid-cols-6"
        >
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
        </DarkBand>

        <StoryFiles step={5} title={files.title} links={files.links} />
      </StoryColumn>
    </div>
  );
}

/** The grey room a diagram is shown in. */
function Panel({ children }: { children: ReactNode }) {
  return <div className="bg-surface-control rounded-card p-4 md:p-10">{children}</div>;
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
