import Image from "next/image";
import { Container } from "@/components/ui/Container";
import type { CaseStudyBody } from "@/content/case-studies/contract-template-management";
import { cn } from "@/lib/cn";
import { sectionDelay, sectionEnter } from "@/lib/enter";
import {
  Bullets,
  columns,
  copy,
  Diagram,
  FilesSection,
  grid,
  h2,
  h3,
  h4,
  label,
  labelColumn,
  left,
  right,
  Section,
  TitledBlock,
  subtitle,
} from "./parts";
import { PrototypeFrame } from "./PrototypeFrame";
import { ScreenCarousel } from "./ScreenCarousel";

/** The body of the contract template management case study. */
export function ColumnsBody({ content }: { content: CaseStudyBody }) {
  const {
    contextSubtitle,
    intro,
    role,
    understanding,
    problem,
    solution,
    impact,
    files,
  } = content;
  const { process, painPoints } = understanding;
  const { newProcess, prototype } = solution;

  return (
    <div className="@container">
      <Container className="gap-between-sections flex flex-col">
        {/* The opening: its title and lead on the left, the text in columns 3–6. */}
        <section
          aria-labelledby="context-title"
          className={cn(grid, sectionEnter)}
          style={sectionDelay(0)}
        >
          <div className={label}>
            <h2 id="context-title" className={h2}>
              Context
            </h2>
            <p className={subtitle}>{contextSubtitle}</p>
          </div>
          <div className="flex flex-col gap-2 md:col-span-4 md:col-start-3">
            {intro.map((paragraph) => (
              <p key={paragraph} className={copy}>
                {paragraph}
              </p>
            ))}
          </div>
        </section>

        <Section id="role" step={1}>
          <div className={grid}>
            <div className={cn(label, "md:row-span-2 md:row-start-1")}>
              <h2 id="role-title" className={h2}>
                {role.title}
              </h2>
              <p className={subtitle}>{role.subtitle}</p>
            </div>
            <h3 className={cn(h4, left, "-mb-3 md:row-start-1")}>{role.listHeading}</h3>
            {role.columns.map((items, index) => (
              <Bullets
                key={index}
                items={items}
                className={cn(
                  index ? right : left,
                  "md:row-start-2",
                  index > 0 && "max-md:-mt-5",
                )}
              />
            ))}
          </div>
        </Section>

        <Section id="understanding" step={2}>
          <TitledBlock id="understanding" title={understanding.title}>
            <div className="gap-between-subsections flex flex-col">
              <div className={cn(grid, "items-start")}>
                <div className={label}>
                  <h3 className={h3}>{process.title}</h3>
                  <p className={subtitle}>{process.subtitle}</p>
                </div>
                <Image
                  src={process.image}
                  alt={process.alt}
                  sizes="(min-width: 1440px) 864px, (min-width: 768px) 62vw, 100vw"
                  className="h-auto w-full md:col-span-4 md:col-start-3"
                />
              </div>
              <div className={grid}>
                <div className={label}>
                  <h3 className={h3}>{painPoints.title}</h3>
                  <p className={subtitle}>{painPoints.subtitle}</p>
                </div>
                {painPoints.topics.map((topic, index) => (
                  <div
                    key={topic.title}
                    className={cn("flex flex-col gap-3", index ? right : left)}
                  >
                    <h4 className={h4}>{topic.title}</h4>
                    <Bullets items={topic.items} />
                  </div>
                ))}
              </div>
            </div>
          </TitledBlock>
        </Section>

        <Section id="problem" step={3}>
          <div className={grid}>
            <h2 id="problem-title" className={cn(h2, label)}>
              {problem.title}
            </h2>
            {problem.columns.map((items, index) => (
              <ul key={index} className={cn("flex flex-col gap-8", index ? right : left)}>
                {items.map((item) => (
                  <li key={item.title} className="flex flex-col gap-2">
                    <h3 className={h4}>{item.title}</h3>
                    <p className={copy}>{item.body}</p>
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </Section>

        <Section id="solution" step={4}>
          <div className={grid}>
            <h2 id="solution-title" className={cn(h2, label)}>
              {solution.title}
            </h2>
            {solution.columns.map((paragraphs, index) => (
              <div
                key={index}
                className={cn("flex flex-col gap-6", index ? right : left)}
              >
                {paragraphs.map((paragraph) => (
                  <p key={paragraph} className={copy}>
                    {paragraph}
                  </p>
                ))}
              </div>
            ))}
          </div>

          <div className="gap-figure-gap flex flex-col">
            <div className={grid}>
              <h3 className={cn(h3, label)}>{newProcess.title}</h3>
              {newProcess.paragraphs.map((paragraph, index) => (
                <p key={paragraph} className={cn(copy, index ? right : left)}>
                  {paragraph}
                </p>
              ))}
            </div>
            <Diagram image={newProcess.image} alt={newProcess.alt} />
          </div>

          <div>
            <h3 className="sr-only">{solution.screensTitle}</h3>
            <ScreenCarousel slides={solution.screens} />
          </div>

          <div className={cn(columns, "gap-y-10")}>
            <div className={cn(labelColumn, "gap-10")}>
              {prototype.topics.map((topic) => (
                <div key={topic.title} className="flex flex-col gap-3">
                  <h3 className={h3}>{topic.title}</h3>
                  {topic.paragraphs.map((paragraph) => (
                    <p key={paragraph} className={copy}>
                      {paragraph}
                    </p>
                  ))}
                </div>
              ))}
              <p className="text-copy text-ink-muted mt-auto">{prototype.caption}</p>
            </div>
            {/* The live prototype, with a hint on the field that starts it. */}
            <div className="border-line rounded-card relative h-[38.5rem] overflow-hidden border md:col-span-4 md:col-start-3 md:h-auto md:min-h-[38.5rem]">
              <PrototypeFrame
                src={prototype.src}
                title={prototype.title}
                hintTarget="#template"
              />
            </div>
          </div>
        </Section>

        <Section id="impact" step={5}>
          <div className={grid}>
            <h2 id="impact-title" className={cn(h2, label, "md:row-start-1")}>
              {impact.title}
            </h2>
            <p className={cn(subtitle, left, "md:row-start-1")}>{impact.intro}</p>
            {impact.columns.map((items, column) => {
              const start = column ? impact.columns[0].length + 1 : 1;
              return (
                <ol
                  key={column}
                  start={start}
                  className={cn(
                    "flex flex-col gap-3 md:row-start-2",
                    column ? right : left,
                  )}
                >
                  {items.map((item, index) => (
                    <li key={item} className={cn(copy, "flex gap-2")}>
                      <span aria-hidden="true" className="font-medium">
                        {start + index}.
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ol>
              );
            })}
          </div>
        </Section>

        <FilesSection step={6} {...files} />
      </Container>
    </div>
  );
}
