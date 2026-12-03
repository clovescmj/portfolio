import type { CSSProperties } from "react";
import { PageImage } from "@/components/ui/PageImage";
import quoteMark from "@/assets/images/about/quote.svg";
import { Container } from "@/components/ui/Container";
import type { ThirdPartyClaimsBody as Content } from "@/content/case-studies/third-party-claims";
import { cn } from "@/lib/cn";
import { sectionDelay, sectionEnter } from "@/lib/enter";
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
import { ScreenCaption } from "./ScreenCaption";

/**
 * Cuts the prototype's frame to the foot of the laptop it draws. Figma paints the frame's
 * backdrop in the band's grey, which would show as a box where the base spills past the
 * band. Measured on the embed, which scales as one piece, so percentages hold at any width.
 * Touch devices don't get it: there the embed draws the screen alone, without the laptop,
 * so nothing is cut and nothing spills out of the band.
 */
const LAPTOP_OUTLINE =
  "polygon(0 0, 100% 0, 100% 94%, 99.6% 95.4%, 98.9% 96.3%, 97.8% 96.8%, 94.6% 96.8%, 94% 97.8%, 88.7% 97.8%, 88.1% 96.8%, 11.9% 96.8%, 11.3% 97.8%, 6% 97.8%, 5.4% 96.8%, 2.2% 96.8%, 1.1% 96.3%, 0.4% 95.4%, 0 94%)";

/** The body of the Youse third-party claims case study, built from the case-study parts, in
 *  the order and arrangement of the case as first published. */
export function ThirdPartyClaimsBody({ content }: { content: Content }) {
  const { context, problem, understanding, strategy, solution, insights, impact } =
    content;
  const { journey, data, research, opportunities } = understanding;
  const { mapping, prototype } = solution;
  const { test, findings, usability } = insights;

  return (
    <div className="@container">
      <Container className="gap-between-sections flex flex-col">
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

        <Section id="problem" step={1}>
          <TwoColumns id="problem" {...problem} />
        </Section>

        <Section id="understanding" step={2}>
          <TitledBlock id="understanding" title={understanding.title}>
            <div className="gap-between-subsections flex flex-col">
              <Diagram image={journey.image} alt={journey.alt} />
              <div className={grid}>
                <h3 className={cn(h3, label)}>{data.title}</h3>
                <Paragraphs items={data.paragraphs} className={left} />
                <Stats items={data.stats} className={cn("h-fit", right)} />
              </div>
              <div className={grid}>
                <h3 className={cn(h3, label)}>{research.title}</h3>
                {research.columns.map((items, index) => (
                  <Bullets key={index} items={items} className={index ? right : left} />
                ))}
              </div>
              <div className={grid}>
                <h3 className={cn(h3, label)}>{opportunities.title}</h3>
                {opportunities.columns.map((paragraph, index) => (
                  <p key={paragraph} className={cn(copy, index ? right : left)}>
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>
          </TitledBlock>
        </Section>

        <Section id="strategy" step={3}>
          <TwoColumns id="strategy" {...strategy} />
        </Section>

        <Section id="solution" step={4}>
          <TitledBlock id="solution" title={solution.title}>
            <div className="gap-between-subsections flex flex-col">
              <Diagram image={solution.journey.image} alt={solution.journey.alt} />
              <div className={cn(grid, "items-start")}>
                <div className={label}>
                  <h3 className={h3}>{mapping.title}</h3>
                  <p className={copy}>{mapping.body}</p>
                </div>
                <PageImage
                  src={mapping.image}
                  alt={mapping.alt}
                  sizes="(min-width: 768px) 448px, 100vw"
                  className="h-auto w-full max-w-[28rem] justify-self-center md:col-span-4 md:col-start-3"
                />
              </div>
            </div>
          </TitledBlock>

          {/* The live prototype, presented like the screens of the contract case, on a grey
              band from edge to edge. The band stops partway down the laptop's base, which
              spills into the page below it (3.5% of the laptop's width, pulled up inside the
              band and given back under it). */}
          <div className="pointer-fine:pb-[calc(min(100%,64rem)*0.035)]">
            <div className="bg-surface-control full-bleed pt-panel pointer-coarse:pb-panel">
              <Container className="flex flex-col items-center gap-6">
                <h3 className="flex max-w-[34rem] flex-col gap-2 text-center">
                  <ScreenCaption title={prototype.title} caption={prototype.caption} />
                </h3>
                <div className="w-full max-w-[64rem]">
                  <div className="relative aspect-[584/372] w-full pointer-fine:-mb-[3.5%]">
                    <p className="text-meta text-ink-muted absolute inset-0 flex items-center justify-center">
                      Loading prototype
                    </p>
                    <iframe
                      // Chrome on iOS writes its own attribute on iframes before React loads.
                      suppressHydrationWarning
                      src={prototype.src}
                      title={prototype.frameTitle}
                      loading="lazy"
                      className="relative h-full w-full border-0 pointer-fine:[clip-path:var(--outline)]"
                      style={{ "--outline": LAPTOP_OUTLINE } as CSSProperties}
                    />
                  </div>
                </div>
              </Container>
            </div>
          </div>
        </Section>

        <Section id="insights" step={5} rule={false}>
          <TitledBlock id="insights" title={insights.title}>
            <div className="gap-figure-gap flex flex-col">
              <div className={grid}>
                <h3 className={cn(h3, label)}>{test.title}</h3>
                <Paragraphs items={test.paragraphs} className={left} />
                <Block title={test.listLabel} className={right}>
                  <Bullets items={test.list} />
                </Block>
              </div>
              <div className="gap-x-column grid gap-y-8 md:grid-cols-2">
                {test.images.map((item) => (
                  <figure key={item.alt} className="flex flex-col gap-3">
                    <div className="bg-surface-control rounded-card px-4 pt-4 md:px-6 md:pt-6">
                      <PageImage
                        src={item.image}
                        alt={item.alt}
                        sizes="(min-width: 768px) 608px, 100vw"
                        className="h-auto w-full"
                      />
                    </div>
                    <figcaption className="text-copy text-ink-muted">
                      {item.caption}
                    </figcaption>
                  </figure>
                ))}
              </div>
            </div>
          </TitledBlock>

          <div className={cn(grid, "items-start")}>
            <h3 className={cn(h3, label)}>{findings.title}</h3>
            <ul className={cn("gap-x-column grid grid-cols-2 gap-y-6", left)}>
              {findings.items.map((item) => (
                <li key={item.title} className="flex flex-col gap-2">
                  <h4 className={h4}>{item.title}</h4>
                  <p className={copy}>{item.body}</p>
                </li>
              ))}
            </ul>
            <figure className={cn("relative isolate flex flex-col gap-3", right)}>
              <PageImage
                src={quoteMark}
                alt=""
                width={90}
                height={78}
                className="absolute -top-4 -left-3 -z-10"
              />
              <blockquote className="text-subsection text-ink leading-normal text-pretty">
                <p>{findings.quote.text}</p>
              </blockquote>
              <figcaption className="text-copy text-ink-muted">
                — {findings.quote.attribution}
              </figcaption>
            </figure>
          </div>

          <div className={grid}>
            <h3 className={cn(h3, label)}>{usability.title}</h3>
            <div className={cn("gap-x-column grid gap-y-6 md:grid-cols-2", wide)}>
              {usability.steps.map((step) => (
                <Block key={step.title} title={step.title}>
                  <p className={copy}>{step.body}</p>
                </Block>
              ))}
            </div>
          </div>
        </Section>

        <Section id="impact" step={6}>
          <div className={grid}>
            <h2 id="impact-title" className={cn(h2, label)}>
              {impact.title}
            </h2>
            <div className={cn("flex flex-col gap-3", left)}>
              <p className={cn(h4, "leading-normal text-pretty")}>{impact.headline}</p>
              <p className={copy}>{impact.body}</p>
            </div>
            <Stats items={impact.stats} className={cn("h-fit", right)} />
          </div>
        </Section>

        <FilesSection step={7} {...content.files} />
      </Container>
    </div>
  );
}

/** A section title beside two columns of text. */
function TwoColumns({
  id,
  title,
  columns,
}: {
  id: string;
  title: string;
  columns: readonly string[];
}) {
  return (
    <div className={grid}>
      <h2 id={`${id}-title`} className={cn(h2, label)}>
        {title}
      </h2>
      {columns.map((paragraph, index) => (
        <p key={paragraph} className={cn(copy, index ? right : left)}>
          {paragraph}
        </p>
      ))}
    </div>
  );
}
