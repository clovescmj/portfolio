import type { StaticImageData } from "next/image";

/** One piece of an article section, in reading order. */
export type ArticleBlock =
  | { kind: "paragraph"; text: string }
  | { kind: "list"; items: string[]; ordered?: boolean }
  | { kind: "code"; text: string }
  | { kind: "image"; image: StaticImageData; alt: string }
  /** Points in time side by side, each with what happened in it. */
  | { kind: "timeline"; items: { label: string; points: string[] }[] };

export type ArticleContent = {
  /** A picture before the first section, beside the title, as a case's cover. */
  opening?: { image: StaticImageData; alt: string };
  sections: { heading: string; blocks: ArticleBlock[] }[];
};
