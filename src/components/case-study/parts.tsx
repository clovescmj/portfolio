import type { StaticImageData } from "next/image";
import { PageImage } from "@/components/ui/PageImage";
import type { ReactNode } from "react";
import { UnderlineLink } from "@/components/ui/UnderlineLink";
import { cn } from "@/lib/cn";
import { sectionDelay, sectionEnter } from "@/lib/enter";

/**
 * What the column case studies and articles are built from: a six-column grid where the
 * section title sits on the left (columns 1–2) and the content in two columns on the right
 * (3–4 and 5–6), a rule between sections, and one type scale. The Loft and contract cases
 * use `story.tsx` instead.
 */
export const columns = "grid md:grid-cols-6 md:gap-x-column";
export const grid = `${columns} gap-y-6`;
export const h2 = "text-section text-ink";
export const h3 = "text-subsection text-ink";
export const h4 = "text-block text-ink";
export const h5 = "text-label text-ink";
/* A title size used for a whole paragraph reads as running text: it takes that line height. */
export const subtitle = "text-block leading-normal text-ink-muted text-pretty";
export const copy = "text-body text-ink text-pretty";
export const labelColumn = "flex flex-col md:col-span-2 md:col-start-1";
export const label = `${labelColumn} gap-3`;
export const left = "md:col-span-2 md:col-start-3";
export const right = "md:col-span-2 md:col-start-5";
/** Both content columns together. */
export const wide = "md:col-span-4 md:col-start-3";

/** A section, under its rule unless `rule` says otherwise. Its heading (`{id}-title`) is placed by the section itself. */
export function Section({
  id,
  step,
  rule = true,
  children,
}: {
  id: string;
  /** Its place in the page's entrance. */
  step: number;
  rule?: boolean;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className={cn(
        "gap-between-subsections flex flex-col",
        rule && "border-line pt-between-sections border-t",
        sectionEnter,
      )}
      style={sectionDelay(step)}
    >
      {children}
    </section>
  );
}

/**
 * A section title on a line of its own, close to the first block under it (the other blocks
 * of the section stay further apart).
 */
export function TitledBlock({
  id,
  title,
  children,
}: {
  /** The section's id: the title gets `{id}-title`. */
  id: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <div className="gap-heading-gap flex flex-col">
      <h2 id={`${id}-title`} className={h2}>
        {title}
      </h2>
      {children}
    </div>
  );
}

/**
 * A wide diagram: it scrolls sideways on small screens to stay readable. There it runs to
 * the screen's edges, starting in line with the text and keeping that margin only at its
 * ends. (Needs a `@container` around the page's body, for `full-bleed`.)
 */
export function Diagram({ image, alt }: { image: StaticImageData; alt: string }) {
  return (
    <div className="max-lg:full-bleed overflow-x-auto">
      {/* The margins sit inside the scrolling box, so the one at the end is kept. */}
      <div className="max-lg:px-gutter max-lg:w-max max-lg:min-w-full">
        <PageImage
          src={image}
          alt={alt}
          // Never narrower than 56rem (896), so a phone must not be sent a phone-wide file.
          sizes="(min-width: 1440px) 1312px, (min-width: 896px) 100vw, 896px"
          className="h-auto w-full min-w-[56rem] max-lg:w-[56rem] max-lg:min-w-full"
        />
      </div>
    </div>
  );
}

export function Paragraphs({
  items,
  className,
}: {
  items: readonly string[];
  className?: string;
}) {
  return (
    <div className={cn("flex flex-col gap-2", className)}>
      {items.map((item) => (
        <p key={item} className={copy}>
          {item}
        </p>
      ))}
    </div>
  );
}

export function Bullets({
  items,
  className,
}: {
  items: readonly string[];
  className?: string;
}) {
  return (
    <ul className={cn("flex flex-col gap-1", className)}>
      {items.map((item) => (
        <li key={item} className={cn(copy, "flex gap-2")}>
          <span aria-hidden="true" className="text-ink-muted">
            •
          </span>
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

/** A titled group inside a column. */
export function Block({
  title,
  className,
  children,
}: {
  title: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={cn("flex flex-col gap-3", className)}>
      <h4 className={h4}>{title}</h4>
      {children}
    </div>
  );
}

/** The big numbers, in a grey box. The caller says how many go side by side. */
export function Stats({
  items,
  className,
}: {
  items: readonly { value: string; label: string; caption?: string }[];
  className?: string;
}) {
  return (
    <ul
      className={cn(
        "bg-surface-control rounded-card gap-x-column grid grid-cols-2 gap-y-6 p-6",
        className,
      )}
    >
      {items.map((item) => (
        <li key={item.value} className="flex flex-col gap-1">
          <span className={h2}>{item.value}</span>
          <span className={h5}>{item.label}</span>
          {item.caption && (
            <span className="text-copy text-ink-muted">{item.caption}</span>
          )}
        </li>
      ))}
    </ul>
  );
}

/** The closing section: links to the files and prototypes. */
export function FilesSection({
  step,
  title,
  links,
}: {
  step: number;
  title: string;
  links: readonly { label: string; href: string }[];
}) {
  return (
    <Section id="files" step={step}>
      <div className={grid}>
        <h2 id="files-title" className={cn(h2, label)}>
          {title}
        </h2>
        <ul className={cn("flex flex-col items-start gap-2", wide)}>
          {links.map((link) => (
            <li key={link.href}>
              <UnderlineLink
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                size="body"
              >
                {link.label}
                <span className="sr-only"> (opens in a new tab)</span>
              </UnderlineLink>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
