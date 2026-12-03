import type { Project } from "@/content/projects";
import { ArticleBody } from "./ArticleBody";
import { ContractBody } from "./ContractBody";
import { LoftAppBody } from "./LoftAppBody";
import { ThirdPartyClaimsBody } from "./ThirdPartyClaimsBody";

/** Draws what is written about a project (a case study or an article) with its own layout. */
export function CaseBody({ body }: { body: Project["body"] }) {
  switch (body.layout) {
    case "article":
      return <ArticleBody content={body.content} />;
    case "contract-templates":
      return <ContractBody content={body.content} />;
    case "loft-app":
      return <LoftAppBody content={body.content} />;
    case "third-party-claims":
      return <ThirdPartyClaimsBody content={body.content} />;
  }
}
