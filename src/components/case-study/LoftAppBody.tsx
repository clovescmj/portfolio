import Image from "next/image";
import { Container } from "@/components/ui/Container";
import type { LoftAppBody as Content } from "@/content/case-studies/loft-app";
import { cn } from "@/lib/cn";
import { sectionDelay, sectionEnter } from "@/lib/enter";
import { DevicePrototype } from "./DevicePrototype";
import {
  Block,
  Bullets,
  copy,
  Diagram,
  FilesSection,
  grid,
  h2,
  h3,
  h4,
  label,
  left,
  Paragraphs,
  right,
  Section,
  Stats,
  TitledBlock,
  wide,
} from "./parts";

/** The body of the Loft app case study, built from the case-study parts, in the order and
 *  arrangement of the case as first published, but for its opening: context, results, role,
 *  then what was learnt. */
export function LoftAppBody({ content }: { content: Content }) {
  const { context, summary, role, understanding, opportunities } = content;
  const { vision, solution, evolution, insights, impact } = content;
  const { mvp, plan } = solution;
  const { userSetup, bottomNavigation, homeFeed, propertyFeedback } = evolution;
  const { interview, process, findings, abTest } = insights;

  return (
    <div className="@container">
      <Container className="gap-between-sections flex flex-col">
        {/* The opening, as in the contract case: its title beside the text. */}
        <section
          aria-labelledby="context-title"
          className={cn(grid, sectionEnter)}
          style={sectionDelay(0)}
        >
          <h2 id="context-title" className={cn(h2, label)}>
            {context.title}
          </h2>
          <Paragraphs items={context.paragraphs} className={wide} />
        </section>

        <Section id="summary" step={1}>
          <div className={grid}>
            <h2 id="summary-title" className={cn(h2, label, "md:row-span-2")}>
              {summary.title}
            </h2>
            {summary.paragraphs.map((paragraph, index) => (
              <p key={paragraph} className={cn(copy, index ? right : left)}>
                {paragraph}
              </p>
            ))}
            <Stats items={summary.stats} className={cn("md:grid-cols-4", wide)} />
          </div>
        </Section>

        <Section id="role" step={2}>
          <div className={grid}>
            <h2 id="role-title" className={cn(h2, label)}>
              {role.title}
            </h2>
            <Paragraphs items={role.paragraphs} className={left} />
            <div className={cn("bg-surface-control rounded-card p-6", right)}>
              <Bullets items={role.responsibilities} />
            </div>
          </div>
        </Section>

        <Section id="understanding" step={3}>
          <TitledBlock id="understanding" title={understanding.title}>
            <div className="gap-between-subsections flex flex-col">
              <div className={grid}>
                <h3 className={cn(h3, label)}>{understanding.usage.title}</h3>
                <Paragraphs items={understanding.usage.paragraphs} className={left} />
                <Stats items={understanding.usage.stats} className={cn("h-fit", right)} />
              </div>
              <div className={grid}>
                <h3 className={cn(h3, label)}>{understanding.research.title}</h3>
                <Paragraphs items={understanding.research.paragraphs} className={left} />
                <ul className={cn("flex flex-col gap-6", right)}>
                  {understanding.research.findings.map((item) => (
                    <li key={item.title} className="flex flex-col gap-2">
                      <h4 className={h4}>{item.title}</h4>
                      <p className={copy}>{item.body}</p>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </TitledBlock>
        </Section>

        <Section id="opportunities" step={4}>
          <TitledBlock id="opportunities" title={opportunities.title}>
            <div className="gap-x-column grid gap-y-8 md:grid-cols-3">
              {opportunities.items.map((item) => (
                <div key={item.title} className="flex flex-col gap-3">
                  <h3 className={h3}>{item.title}</h3>
                  {"body" in item ? (
                    <p className={copy}>{item.body}</p>
                  ) : (
                    <Bullets items={item.list} />
                  )}
                </div>
              ))}
            </div>
          </TitledBlock>
        </Section>

        {/* The dark band: it runs from edge to edge, with the text in columns 1–4 and the
            photo down the last two. */}
        <section
          aria-labelledby="vision-title"
          className={cn("bg-ink text-surface py-panel full-bleed", sectionEnter)}
          style={sectionDelay(5)}
        >
          <Container className={cn(grid, "gap-y-10")}>
            <div className="gap-between-subsections flex flex-col justify-between md:col-span-4">
              <div className="flex flex-col gap-6">
                <h2 id="vision-title" className="text-section">
                  {vision.title}
                </h2>
                <p className="text-subsection leading-normal text-pretty">
                  {vision.statement}
                </p>
              </div>
              <div className="md:gap-x-column grid gap-8 md:grid-cols-2">
                <div className="flex flex-col gap-3">
                  <h3 className="text-label text-surface-muted">
                    {vision.principlesTitle}
                  </h3>
                  <ul className="text-subsection flex flex-col gap-1">
                    {vision.principles.map((principle) => (
                      <li key={principle}>{principle}</li>
                    ))}
                  </ul>
                </div>
                <div className="flex flex-col gap-3">
                  <h3 className="text-label text-surface-muted">{vision.searchTitle}</h3>
                  <div className="grid grid-cols-2 gap-6">
                    {vision.search.map((group) => (
                      <div key={group.label} className="flex flex-col gap-3">
                        <h4 className="text-subsection">{group.label}</h4>
                        <ul className="text-body flex flex-col gap-1">
                          {group.items.map((item) => (
                            <li key={item}>{item}</li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
            <div className="rounded-card relative aspect-[635/900] w-full overflow-hidden md:col-span-2 md:max-w-[20rem] md:self-center md:justify-self-end">
              <Image
                src={vision.image}
                alt={vision.alt}
                fill
                sizes="(min-width: 768px) 440px, 100vw"
                className="object-cover object-top"
              />
            </div>
          </Container>
        </section>

        <Section id="solution" step={6} rule={false}>
          <TitledBlock id="solution" title={solution.title}>
            <div className="gap-figure-gap flex flex-col">
              <div className={grid}>
                <h3 className={cn(h3, label)}>{mvp.title}</h3>
                {mvp.paragraphs.map((paragraph, index) => (
                  <p key={paragraph} className={cn(copy, index ? right : left)}>
                    {paragraph}
                  </p>
                ))}
              </div>
              <Diagram image={mvp.image} alt={mvp.alt} />
            </div>
          </TitledBlock>
          <div className="gap-figure-gap flex flex-col">
            <div className={grid}>
              <h3 className={cn(h3, label)}>{plan.title}</h3>
              <Paragraphs items={plan.paragraphs} className={left} />
              <Block title={plan.featuresTitle} className={right}>
                <Bullets items={plan.features} className="block columns-2 gap-x-6" />
              </Block>
            </div>
            <Diagram image={plan.image} alt={plan.alt} />
          </div>
        </Section>

        <Section id="evolution" step={7}>
          <div className={grid}>
            <h2 id="evolution-title" className={cn(h2, label)}>
              {evolution.title}
            </h2>
            <Paragraphs items={evolution.paragraphs} className={left} />
            <Block title={evolution.flowsTitle} className={right}>
              <Bullets items={evolution.flows} />
            </Block>
          </div>

          <div className="gap-figure-gap flex flex-col">
            <div className={grid}>
              <h3 className={cn(h3, label)}>{userSetup.title}</h3>
              <Paragraphs items={userSetup.paragraphs} className={left} />
              <Block title={userSetup.goalsTitle} className={right}>
                <Bullets items={userSetup.goals} />
              </Block>
            </div>
            <Diagram image={userSetup.image} alt={userSetup.alt} />
          </div>

          <Feature feature={bottomNavigation}>
            <Image
              src={bottomNavigation.image}
              alt={bottomNavigation.alt}
              sizes="(min-width: 768px) 440px, 100vw"
              className="h-auto w-full"
            />
          </Feature>
          <Feature feature={homeFeed}>
            <DevicePrototype {...homeFeed.prototype} />
          </Feature>
          <Feature feature={propertyFeedback}>
            <DevicePrototype {...propertyFeedback.prototype} />
          </Feature>
        </Section>

        <Section id="insights" step={8}>
          <TitledBlock id="insights" title={insights.title}>
            <div className="flex flex-col gap-6">
              <h3 className={h3}>{interview.title}</h3>
              <div className="gap-x-column grid gap-y-6 md:grid-cols-3">
                {interview.columns.map((column) => (
                  <Block key={column.title} title={column.title}>
                    {"body" in column ? (
                      <p className={copy}>{column.body}</p>
                    ) : (
                      <Bullets items={column.list} />
                    )}
                  </Block>
                ))}
              </div>
            </div>
          </TitledBlock>
          <div className={grid}>
            <h3 className={cn(h3, label)}>{process.title}</h3>
            <div
              className={cn("gap-x-column grid grid-cols-2 gap-y-6 md:grid-cols-4", wide)}
            >
              {process.columns.map((column) => (
                <Block key={column.title} title={column.title}>
                  <Bullets items={column.list} />
                </Block>
              ))}
            </div>
          </div>
          <div className={grid}>
            <h3 className={cn(h3, label)}>{findings.title}</h3>
            <div className={cn("gap-x-column grid gap-y-6 md:grid-cols-2", wide)}>
              {findings.topics.map((topic) => (
                <Block
                  key={topic.title}
                  title={topic.title}
                  className={cn(
                    "tag" in topic && "bg-surface-control rounded-card relative -m-4 p-4",
                  )}
                >
                  {"tag" in topic && (
                    <span className="bg-ink text-surface text-meta rounded-pill absolute -top-3 right-4 px-3 py-1">
                      {topic.tag}
                    </span>
                  )}
                  <Paragraphs items={topic.body} />
                </Block>
              ))}
            </div>
          </div>
          <div className="gap-figure-gap flex flex-col">
            <div className={grid}>
              <h3 className={cn(h3, label)}>{abTest.title}</h3>
              {abTest.paragraphs.map((paragraph, index) => (
                <p key={paragraph} className={cn(copy, index ? right : left)}>
                  {paragraph}
                </p>
              ))}
            </div>
            <Diagram image={abTest.image} alt={abTest.alt} />
          </div>
        </Section>

        <Section id="impact" step={9}>
          <TitledBlock id="impact" title={impact.title}>
            <div className={grid}>
              <h3 className={cn(h3, label)}>{impact.product.title}</h3>
              <Stats
                items={impact.product.stats}
                className={cn("md:grid-cols-2", wide)}
              />
            </div>
          </TitledBlock>
          <div className={grid}>
            <h3 className={cn(h3, label)}>{impact.process.title}</h3>
            <div className={cn("gap-x-column grid gap-y-6 md:grid-cols-2", wide)}>
              {impact.process.topics.map((topic) => (
                <Block key={topic.title} title={topic.title}>
                  <Paragraphs items={topic.body} />
                </Block>
              ))}
            </div>
          </div>
        </Section>

        <Section id="samples" step={10}>
          <div className={grid}>
            <h2 id="samples-title" className={cn(h2, label)}>
              {content.samples.title}
            </h2>
            <div className="gap-x-column grid gap-y-8 md:col-span-6 md:col-start-1 md:grid-cols-2">
              {content.samples.columns.map((shots, index) => (
                <div key={index} className="flex flex-col gap-8">
                  {shots.map((shot) => (
                    <Image
                      key={shot.alt}
                      src={shot.image}
                      alt={shot.alt}
                      sizes="(min-width: 768px) 656px, 100vw"
                      className="rounded-card h-auto w-full"
                    />
                  ))}
                </div>
              ))}
            </div>
          </div>
        </Section>

        <FilesSection step={11} {...content.files} />
      </Container>
    </div>
  );
}

/** One feature of the app: its text and goals on the left, what it looks like beside them. */
function Feature({
  feature,
  children,
}: {
  feature: {
    title: string;
    paragraphs: readonly string[];
    goalsTitle: string;
    goals: readonly string[];
  };
  children: React.ReactNode;
}) {
  return (
    <div className={cn(grid, "items-start")}>
      <h3 className={cn(h3, label)}>{feature.title}</h3>
      <div className={cn("flex flex-col gap-6", left)}>
        <Paragraphs items={feature.paragraphs} />
        <Block title={feature.goalsTitle}>
          <Bullets items={feature.goals} />
        </Block>
      </div>
      <div className={right}>{children}</div>
    </div>
  );
}
