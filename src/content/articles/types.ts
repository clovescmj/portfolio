import type { StaticImageData } from "next/image";

/** One piece of an article section, in reading order. */
export type ArticleBlock =
  | { kind: "paragraph"; text: string }
  | { kind: "list"; items: string[]; ordered?: boolean }
  | { kind: "code"; text: string }
  | { kind: "image"; image: StaticImageData; alt: string };

export type ArticleContent = {
  sections: { heading: string; blocks: ArticleBlock[] }[];
};
