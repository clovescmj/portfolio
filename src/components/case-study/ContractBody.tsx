import { Fragment } from "react";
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
import type { CaseStudyBody } from "@/content/case-studies/contract-template-management";
import { PrototypeFrame } from "./PrototypeFrame";
import { ScreenCarousel } from "./ScreenCarousel";

/** The body of the contract case: told like the Loft one, with little text and the work shown large. */
export function ContractBody({ content }: { content: CaseStudyBody }) {
  const { overview, before, problem, solution, newProcess, attachments } = content;
  const { impact, files } = content;
  const { interviews } = problem;

  return (
    <div className="@container">
      <StoryColumn>
        <Overview label={overview.label} facts={overview.facts}>
          <div className="flex flex-col gap-4">
            <p className="text-label text-ink-muted">{before.title}</p>
            {/* The same four columns as the facts above, so the two numbers read as a pair. */}
            <BigStats
              items={before.stats}
              className="gap-y-8 md:grid-cols-2 xl:grid-cols-4"
            />
          </div>
        </Overview>

        <Chapter
          id="problem"
          step={1}
          eyebrow={problem.eyebrow}
          title={problem.title}
          text={problem.text}
          align="start"
          // On a phone the diagram keeps a readable size and scrolls sideways.
          media={
            <div className="max-md:full-bleed max-md:overflow-x-auto">
              {/* The margins sit inside the scrolling box, so the one at the end is kept. */}
              <div className="max-md:px-gutter max-md:w-max">
                <div className="max-md:w-[40rem]">
                  <MediaImage image={problem.image} alt={problem.alt} />
                </div>
              </div>
            </div>
          }
        >
          <Group title={problem.painPoints.title}>
            <Points items={problem.painPoints.topics} columns={3} level="h4" />
          </Group>
          {/* What the interviews turned up that shaped the design. */}
          <SetApart>
            <Headline eyebrow={interviews.eyebrow} title={interviews.title} level="h3">
              <p className="text-lead text-ink-muted text-pretty">{interviews.lead}</p>
              {interviews.paragraphs.map((paragraph) => (
                <p key={paragraph} className="text-body text-ink-muted text-pretty">
                  {paragraph}
                </p>
              ))}
            </Headline>
          </SetApart>
        </Chapter>
      </StoryColumn>

      <DarkBand
        labelledBy="solution-title"
        spaced
        className="flex flex-col gap-16 max-md:gap-10"
      >
        <div className="gap-x-column grid md:grid-cols-6">
          <div className="flex flex-col gap-4 text-center md:col-span-4 md:col-start-2">
            <h2 id="solution-title" className="text-label text-surface-muted">
              {solution.eyebrow}
            </h2>
            <p className="text-statement text-pretty">{solution.title}</p>
            <p className="text-lead text-surface-muted text-pretty">{solution.text}</p>
          </div>
        </div>
        <ScreenCarousel slides={solution.screens} />
      </DarkBand>

      <StoryColumn>
        <Chapter
          id="process"
          step={2}
          eyebrow={newProcess.eyebrow}
          title={newProcess.title}
          text={newProcess.text}
          body={newProcess.body}
        >
          <WideImage image={newProcess.image} alt={newProcess.alt} />
        </Chapter>

        {/* The words, the AI part included, in columns 1–2; the prototype beside them. */}
        <Chapter
          id="attachments"
          step={3}
          eyebrow={attachments.eyebrow}
          title={attachments.title}
          text={attachments.text}
          body={attachments.body}
          align="start"
          aside={
            <div className="flex flex-col gap-3">
              <h3 className="text-subsection text-ink text-balance">
                {attachments.ai.title}
              </h3>
              <p className="text-body text-ink-muted text-pretty">
                {attachments.ai.body}
              </p>
            </div>
          }
          // The prototype's page is 1440 by 1000: in a taller box its sides are cut.
          media={
            <div className="border-line rounded-card relative h-[38.5rem] overflow-hidden border lg:aspect-[36/25] lg:h-auto">
              <PrototypeFrame
                src={attachments.prototype.src}
                title={attachments.prototype.title}
                hintTarget="#template"
              />
            </div>
          }
        />

        {/* The close, headed like the Loft one. */}
        <Chapter
          id="impact"
          step={4}
          eyebrow={impact.eyebrow}
          title={impact.title}
          text={impact.text}
          align="start"
          media={
            <ul className="gap-x-column grid gap-y-6 md:grid-cols-3">
              {impact.results.map((item) => (
                <li
                  key={item.title}
                  className="bg-surface-control rounded-card flex flex-col gap-3 p-6"
                >
                  <h3 className="text-subsection text-ink text-pretty">
                    {/* A hyphenated word stays in one piece. */}
                    {item.title.split(" ").map((word, index) => (
                      <Fragment key={index}>
                        {index > 0 && " "}
                        <span className="whitespace-nowrap">{word}</span>
                      </Fragment>
                    ))}
                  </h3>
                  <p className="text-body text-ink-muted text-pretty">{item.body}</p>
                </li>
              ))}
            </ul>
          }
        />

        <StoryFiles step={5} title={files.title} links={files.links} ruled />
      </StoryColumn>
    </div>
  );
}
