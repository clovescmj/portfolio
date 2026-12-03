import { Container } from "@/components/ui/Container";
import { ProjectCard } from "@/components/project/ProjectCard";
import { projects, type Project } from "@/content/projects";
import { enterDelay } from "@/lib/enter";
import { SELECTED_WORK_ID } from "./anchors";

/* Cases have a cover; the articles don't. */
const cases = projects.filter((project) => project.cover);
const articles = projects.filter((project) => !project.cover);

export function SelectedWork() {
  return (
    // On phones the covers are wider than the page's margins (transparent at the sides).
    <section
      id={SELECTED_WORK_ID}
      aria-labelledby="selected-work-title"
      className="max-md:overflow-x-clip"
    >
      <Container className="gap-title-gap flex flex-col">
        <h2
          id="selected-work-title"
          className="text-heading text-ink motion-safe:animate-enter"
          style={enterDelay(3)}
        >
          Selected work
        </h2>
        {/* Cases take a row each; the articles sit two to a row, under a rule. */}
        <div className="gap-between-sections flex flex-col">
          {/* On phones 64, which with each card's room for its cover makes 80. */}
          <ul className="gap-card-gap flex flex-col max-md:gap-16">
            {cases.map((project, index) => (
              <Item key={project.slug} project={project} index={index} />
            ))}
          </ul>
          <hr className="border-line" />
          <ul className="gap-column grid lg:grid-cols-2">
            {articles.map((project, index) => (
              <Item key={project.slug} project={project} index={cases.length + index} />
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}

/** One card, coming in after the ones before it. */
function Item({ project, index }: { project: Project; index: number }) {
  return (
    <li className="motion-safe:animate-enter" style={enterDelay(4 + index)}>
      <ProjectCard project={project} priority={index === 0} />
    </li>
  );
}
