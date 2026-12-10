import type { StaticImageData } from "next/image";
import { ZoomableImage } from "@/components/ui/ZoomableImage";
import type { ArticleBlock, ArticleContent } from "@/content/articles/types";
import { cn } from "@/lib/cn";
import { sectionDelay, sectionEnter } from "@/lib/enter";
import { Bullets, copy, h3 } from "./parts";

/** The body of an article: one column, each section's title over its text. */
export function ArticleBody({ content }: { content: ArticleContent }) {
  return (
    <div className="gap-title-gap flex flex-col">
      {content.opening && (
        <div className={sectionEnter} style={sectionDelay(0)}>
          <ArticleImage {...content.opening} priority />
        </div>
      )}
      {content.sections.map((section, place) => {
        const index = content.opening ? place + 1 : place;
        const id = `section-${place + 1}`;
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
      return <ArticleImage image={block.image} alt={block.alt} className="mt-4" />;
    case "timeline":
      return (
        <ol className="gap-x-column mt-4 grid gap-y-4 md:grid-cols-2">
          {block.items.map((item) => (
            <li
              key={item.label}
              className="bg-surface-control rounded-card flex flex-col gap-3 p-6"
            >
              <p className="text-label text-ink-muted">{item.label}</p>
              <ul className="flex flex-col gap-1">
                {item.points.map((point) => (
                  <li key={point} className="text-subsection text-ink">
                    {point}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      );
  }
}

/** An article picture's widths: the text column, or the phone's sideways strip (56rem). */
export const ARTICLE_IMAGE_SIZES =
  "(min-width: 1440px) 864px, (min-width: 1024px) 65vw, 896px";

/**
 * The text's width on wide screens; below them, edge to edge and scrolling sideways at 56rem,
 * as a case's diagrams, as its details are too small at a phone's width.
 */
function ArticleImage({
  image,
  alt,
  priority,
  className,
}: {
  image: StaticImageData;
  alt: string;
  /** For the opening picture, the first thing seen. */
  priority?: boolean;
  className?: string;
}) {
  return (
    // Only phones scroll it sideways. The scroller would clip the picture's shadow, so it
    // gets a little room above and below, taken back by the margins.
    <div
      className={cn(
        "max-lg:full-bleed max-lg:-my-5 max-lg:overflow-x-auto max-lg:py-5",
        className,
      )}
    >
      <div className="max-lg:px-gutter max-lg:w-max max-lg:min-w-full">
        <ZoomableImage
          image={image}
          alt={alt}
          priority={priority}
          sizes={ARTICLE_IMAGE_SIZES}
          className="max-lg:w-[56rem] max-lg:min-w-full"
        />
      </div>
    </div>
  );
}
