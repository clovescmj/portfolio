import type { Project } from "@/content/projects";
import { ColumnsBody } from "./ColumnsBody";
import { LoftAppBody } from "./LoftAppBody";
import { ThirdPartyClaimsBody } from "./ThirdPartyClaimsBody";

/** Draws a project's case study with its own layout. */
export function CaseBody({ body }: { body: Project["body"] }) {
  switch (body.layout) {
    case "contract-templates":
      return <ColumnsBody content={body.content} />;
    case "loft-app":
      return <LoftAppBody content={body.content} />;
    case "third-party-claims":
      return <ThirdPartyClaimsBody content={body.content} />;
  }
}
