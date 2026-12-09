import type { StaticImageData } from "next/image";
import { PageImage } from "@/components/ui/PageImage";
import type { ReactNode } from "react";
import { Container } from "@/components/ui/Container";
import { UnderlineLink } from "@/components/ui/UnderlineLink";
import { cn } from "@/lib/cn";
import { Diagram } from "./parts";
import { sectionDelay, sectionEnter } from "@/lib/enter";

/**
 * What the "story" case studies are built from (Loft and contracts):
 * facts and numbers up front, then parts that say their point in a large headline and show
 * it, with dark bands for the big moments. The other cases use `parts.tsx`.
 *
 * The page around these must be a `@container`, for the full-width bands.
 */

/** A run of parts in the page's column, a chapter's distance apart. */
export function StoryColumn({ children }: { children: ReactNode }) {
  return <Container className="gap-chapter flex flex-col">{children}</Container>;
}

/** Who did what, then whatever numbers open the case. */
export function Overview({
  label,
  facts,
  children,
}: {
  label: string;
  facts: readonly (readonly [string, string])[];
  children: ReactNode;
}) {
  return (
    <section
      aria-label={label}
      className={cn("flex flex-col gap-12", sectionEnter)}
      style={sectionDelay(0)}
    >
      <dl className="border-line gap-x-column grid grid-cols-2 gap-y-6 border-b pb-8 lg:grid-cols-4">
        {facts.map(([term, value]) => (
          <div key={term} className="flex flex-col gap-1">
            <dt className="text-label text-ink-muted">{term}</dt>
            <dd className="text-block text-ink">{value}</dd>
          </div>
        ))}
      </dl>
      {children}
    </section>
  );
}

/** Numbers in large type, each with what it counts. `className` sets the columns. */
export function BigStats({
  items,
  className,
}: {
  items: readonly { value: string; label: string; caption?: string }[];
  className: string;
}) {
  return (
    <ul className={cn("gap-x-column grid", className)}>
      {items.map((stat) => (
        <li key={stat.value + stat.label} className="flex flex-col gap-2">
          <span className="text-statement text-ink whitespace-nowrap">{stat.value}</span>
          <span className="text-block text-ink">{stat.label}</span>
          {stat.caption && (
            <span className="text-copy text-ink-muted">{stat.caption}</span>
          )}
        </li>
      ))}
    </ul>
  );
}

/** The large headline of a part: its name over it, and what there is to read beside it. */
export function Headline({
  eyebrow,
  title,
  titleId,
  level: Title = "h2",
  narrow = false,
  text,
  children,
}: {
  /** The part's name over its headline. Left out where the headline is the name. */
  eyebrow?: string;
  title: string;
  titleId?: string;
  level?: "h2" | "h3";
  /** On wide screens the title keeps to two columns instead of three. */
  narrow?: boolean;
  text?: string;
  /** More than a lead: several paragraphs, in the lead's place. */
  children?: ReactNode;
}) {
  const beside = "md:col-span-3 md:col-start-4 md:self-start";

  return (
    <div className="gap-x-column grid gap-y-4 md:grid-cols-6">
      {eyebrow && <p className="text-label text-ink-muted md:col-span-6">{eyebrow}</p>}
      <Title
        id={titleId}
        className={cn(
          "text-statement text-ink text-balance md:col-span-3",
          narrow && "min-[85rem]:col-span-2",
        )}
      >
        {title}
      </Title>
      {text && (
        <p className={cn("text-lead text-ink-muted text-pretty", beside)}>{text}</p>
      )}
      {children && <div className={cn("flex flex-col gap-4", beside)}>{children}</div>}
    </div>
  );
}

/**
 * A part of the story: what it is about, its point in large type, then the evidence. With
 * `media`, the heading and text stack in columns 1–2 and the media takes 3–6.
 */
export function Chapter({
  id,
  step,
  eyebrow,
  title,
  text,
  body,
  narrow,
  aside,
  media,
  align = "center",
  children,
}: {
  id: string;
  /** Its place in the page's entrance. */
  step: number;
  /** See `Headline`. */
  eyebrow?: string;
  title: string;
  text?: string;
  /** The rest of the text in smaller type, under the lead. */
  body?: string;
  /** See `Headline`. Only without media. */
  narrow?: boolean;
  /** More to read under the lead, beside the media. */
  aside?: ReactNode;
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
            // Centred pictures have empty space at the foot: what follows comes up into it.
            align === "center" ? "lg:-mb-8 lg:items-center" : "lg:items-start",
          )}
        >
          <div className="flex flex-col gap-4 lg:col-span-2">
            {eyebrow && <p className="text-label text-ink-muted">{eyebrow}</p>}
            <h2 id={`${id}-title`} className="text-statement text-ink text-balance">
              {title}
            </h2>
            {text && <p className="text-lead text-ink-muted text-pretty">{text}</p>}
            {body && <p className="text-body text-ink-muted text-pretty">{body}</p>}
            {aside && <div className="flex flex-col gap-6 pt-6">{aside}</div>}
          </div>
          <div className="lg:col-span-4">{media}</div>
        </div>
      ) : (
        <Headline
          eyebrow={eyebrow}
          title={title}
          titleId={`${id}-title`}
          narrow={narrow}
          text={body ? undefined : text}
        >
          {body && (
            <>
              {text && <p className="text-lead text-ink-muted text-pretty">{text}</p>}
              <p className="text-body text-ink-muted text-pretty">{body}</p>
            </>
          )}
        </Headline>
      )}
      {children}
    </section>
  );
}

/** A turning point inside a chapter, set apart from what came before it. */
export function SetApart({ children }: { children: ReactNode }) {
  return <div className="flex flex-col gap-10 pt-10 md:pt-20">{children}</div>;
}

/** A subsection of a chapter, further from what is above it than the chapter's own gap. */
export function Subsection({ children }: { children: ReactNode }) {
  return <div className="pt-heading-gap">{children}</div>;
}

/** A titled group inside a chapter. */
export function Group({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-6">
      <h3 className="text-subsection text-ink">{title}</h3>
      {children}
    </div>
  );
}

/** Short points side by side, each under its own rule. */
export function Points({
  items,
  columns,
  level: Title = "h3",
}: {
  items: readonly { title: string; body: string; tag?: string }[];
  columns: 3 | 4;
  /** `h4` inside a `Group`, which has the `h3`. */
  level?: "h3" | "h4";
}) {
  return (
    <ul
      className={cn(
        "gap-x-column grid gap-y-6",
        columns === 3 ? "md:grid-cols-3" : "md:grid-cols-4",
      )}
    >
      {items.map((item) => (
        <li key={item.title} className="border-line flex flex-col gap-2 border-t pt-4">
          {/* The tag keeps to the title's line without making it any taller. */}
          <div className="flex flex-wrap items-center gap-2">
            <Title className="text-block text-ink">{item.title}</Title>
            {item.tag && (
              <span className="bg-surface-control text-copy text-ink rounded-pill -my-0.5 px-2.5 py-0.5">
                {item.tag}
              </span>
            )}
          </div>
          <p className="text-body text-ink-muted text-pretty">{item.body}</p>
        </li>
      ))}
    </ul>
  );
}

/** A dark band from one edge of the page to the other. */
export function DarkBand({
  labelledBy,
  spaced = false,
  className,
  children,
}: {
  labelledBy: string;
  /** Between two `StoryColumn`s it keeps a chapter's distance; inside one, it has it. */
  spaced?: boolean;
  /** For the column inside the band. */
  className?: string;
  children: ReactNode;
}) {
  return (
    <section
      aria-labelledby={labelledBy}
      className={cn("bg-ink text-surface full-bleed py-band", spaced && "my-chapter")}
    >
      <Container className={className}>{children}</Container>
    </section>
  );
}

/** The picture beside a chapter's heading (columns 3–6). */
export function MediaImage({ image, alt }: { image: StaticImageData; alt: string }) {
  return (
    <PageImage
      src={image}
      alt={alt}
      sizes="(min-width: 1440px) 861px, (min-width: 1024px) 65vw, 100vw"
      className="h-auto w-full"
    />
  );
}

/**
 * A wide diagram, scrolling sideways where it would be too small to read. By default it runs
 * edge to edge on small screens (see `Diagram`); `bleed={false}` keeps it inside its box, for
 * one that sits in a panel.
 */
export function WideImage({
  image,
  alt,
  bleed = true,
}: {
  image: StaticImageData;
  alt: string;
  bleed?: boolean;
}) {
  if (bleed) return <Diagram image={image} alt={alt} />;
  return (
    <div className="overflow-x-auto">
      <PageImage
        src={image}
        alt={alt}
        sizes="(min-width: 1440px) 1312px, (min-width: 896px) 100vw, 896px"
        className="h-auto w-full min-w-[56rem]"
      />
    </div>
  );
}

/** The closing links to the files and prototypes. */
export function StoryFiles({
  step,
  title,
  links,
  ruled = false,
}: {
  step: number;
  title: string;
  links: readonly { label: string; href: string }[];
  /** Under a hairline, when what comes before would run into it. */
  ruled?: boolean;
}) {
  return (
    <section
      aria-labelledby="files-title"
      className={cn(
        "gap-x-column grid gap-y-10 lg:grid-cols-6",
        ruled && "border-line border-t pt-16",
        sectionEnter,
      )}
      style={sectionDelay(step)}
    >
      <h2 id="files-title" className="text-statement text-ink text-balance lg:col-span-2">
        {title}
      </h2>
      <ul className="flex flex-col items-start gap-3 lg:col-span-4 lg:col-start-3">
        {links.map((link) => (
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
  );
}
