import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BackLink } from "@/components/project/BackButton";
import { ProjectView } from "@/components/project/ProjectView";
import { getProject, projects } from "@/content/projects";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const project = getProject((await params).slug);
  return project ? { title: project.title, description: project.summary } : {};
}

export default async function ProjectPage({ params }: Props) {
  const project = getProject((await params).slug);
  if (!project) notFound();

  return (
    <main id="main">
      <ProjectView project={project} back={<BackLink />} />
    </main>
  );
}
