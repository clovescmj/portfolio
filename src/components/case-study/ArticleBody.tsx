import { PageImage } from "@/components/ui/PageImage";
import type { ArticleBlock, ArticleContent } from "@/content/articles/types";
import { cn } from "@/lib/cn";
import { sectionDelay, sectionEnter } from "@/lib/enter";
import { Bullets, copy, h3 } from "./parts";

/** The body of an article: one column, each section's title over its text. */
export function ArticleBody({ content }: { content: ArticleContent }) {
  return (
    <div className="gap-title-gap flex flex-col">
      {content.sections.map((section, index) => {
        const id = `section-${index + 1}`;
        return (
          <section
            key={section.heading}
            id={id}
            aria-labelledby={`${id}-title`}
            className={cn("flex flex-col gap-4", sectionEnter)}
            style={sectionDelay(index)}
          >
            <h2 id={`${id}-title`} className={h3}>
              {section.heading}
            </h2>
            {section.blocks.map((block, position) => (
              <Block key={position} block={block} />
            ))}
          </section>
        );
      })}
    </div>
  );
}

function Block({ block }: { block: ArticleBlock }) {
  switch (block.kind) {
    case "paragraph":
      return <p className={copy}>{block.text}</p>;
    case "list":
      return block.ordered ? (
        <ol className={cn(copy, "flex list-inside list-decimal flex-col gap-1")}>
          {block.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ol>
      ) : (
        <Bullets items={block.items} />
      );
    case "code":
      return (
        <pre className="bg-surface-control rounded-card text-copy text-ink p-6 font-mono break-words whitespace-pre-wrap">
          <code>{block.text}</code>
        </pre>
      );
    case "image":
      return (
        <PageImage
          src={block.image}
          alt={block.alt}
          sizes="(min-width: 1440px) 864px, (min-width: 1024px) 65vw, 100vw"
          className="mt-4 h-auto w-full"
        />
      );
  }
}
