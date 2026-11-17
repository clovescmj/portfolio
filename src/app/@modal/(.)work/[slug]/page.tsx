import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { OverlayBackButton } from "@/components/project/overlay/OverlayBackButton";
import { ProjectOverlay } from "@/components/project/overlay/ProjectOverlay";
import { ProjectView } from "@/components/project/ProjectView";
import { getProject, projects } from "@/content/projects";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const project = getProject((await params).slug);
  return project ? { title: project.title, description: project.summary } : {};
}

/**
 * The same project page, but intercepted: opened from the home with a client
 * navigation it grows out of the card; a direct visit or refresh renders
 * /work/[slug] instead.
 */
export default async function InterceptedProjectPage({ params }: Props) {
  const project = getProject((await params).slug);
  if (!project) notFound();

  return (
    <ProjectOverlay slug={project.slug} title={project.title}>
      <ProjectView project={project} back={<OverlayBackButton />} />
    </ProjectOverlay>
  );
}
