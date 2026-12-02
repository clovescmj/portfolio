import { Container } from "@/components/ui/Container";
import { ProjectCard } from "@/components/project/ProjectCard";
import { projects } from "@/content/projects";
import { enterDelay } from "@/lib/enter";
import { SELECTED_WORK_ID } from "./anchors";

export function SelectedWork() {
  return (
    <section id={SELECTED_WORK_ID} aria-labelledby="selected-work-title">
      <Container className="gap-title-gap flex flex-col">
        <h2
          id="selected-work-title"
          className="text-heading text-ink motion-safe:animate-enter"
          style={enterDelay(3)}
        >
          Selected work
        </h2>
        <ul className="gap-card-gap flex flex-col">
          {projects.map((project, index) => (
            <li
              key={project.slug}
              className="motion-safe:animate-enter"
              style={enterDelay(4 + index)}
            >
              <ProjectCard project={project} priority={index === 0} />
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
