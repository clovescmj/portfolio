import type { ReactNode } from "react";
import type { Project } from "@/content/projects";
import { ContextSection } from "./context/ContextSection";
import { ProjectHeader } from "./ProjectHeader";

/**
 * The whole project page, independent of where it is shown: as the standalone
 * route (/work/[slug]) or inside the overlay that grows out of the home card.
 * `back` is the control that leaves the page, which differs between the two.
 */
export function ProjectView({ project, back }: { project: Project; back: ReactNode }) {
  return (
    <div className="min-h-dvh overflow-x-clip bg-white pb-19">
      <div className="gap-hero-gap flex flex-col">
        <ProjectHeader project={project} back={back} />
        <ContextSection context={project.context} />
      </div>
    </div>
  );
}
