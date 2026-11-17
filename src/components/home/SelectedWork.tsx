import { Container } from "@/components/ui/Container";
import { ProjectCard } from "@/components/project/ProjectCard";
import { projects } from "@/content/projects";
import { enterDelay } from "@/lib/enter";
import { SELECTED_WORK_ID } from "./anchors";

// TEMPORARY: each project is listed twice so the home is long enough to scroll.
const listed = [...projects, ...projects];

export function SelectedWork() {
  return (
    <section
      id={SELECTED_WORK_ID}
      aria-labelledby="selected-work-title"
      className="scroll-mt-24 pb-24"
    >
      <Container className="gap-title-gap flex flex-col">
        <h2
          id="selected-work-title"
          className="text-heading text-ink-strong motion-safe:animate-enter"
          style={enterDelay(3)}
        >
          Selected work
        </h2>
        <ul className="flex flex-col gap-12">
          {listed.map((project, index) => (
            <li
              key={`${project.slug}-${index}`}
              className="motion-safe:animate-enter"
              style={enterDelay(4 + index)}
            >
              <ProjectCard project={project} instance={index} priority={index === 0} />
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
