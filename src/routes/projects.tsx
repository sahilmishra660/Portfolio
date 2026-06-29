import { createFileRoute } from "@tanstack/react-router";
import { Section } from "../components/Section";
import { ProjectCard } from "../components/ProjectCard";
import { personal, projects } from "../lib/portfolio-data";

export const Route = createFileRoute("/projects")({
  head: () => ({
    meta: [
      { title: `Projects — ${personal.name}` },
      { name: "description", content: `Selected projects by ${personal.name}, ${personal.role.toLowerCase()}.` },
      { property: "og:title", content: `Projects — ${personal.name}` },
      { property: "og:description", content: `Selected projects by ${personal.name}, ${personal.role.toLowerCase()}.` },
      { property: "og:url", content: "/projects" },
    ],
    links: [{ rel: "canonical", href: "/projects" }],
  }),
  component: ProjectsPage,
});

function ProjectsPage() {
  return (
    <Section className="py-16 sm:py-24">
      <h1 className="font-heading text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
        Projects
      </h1>
      <p className="mt-4 max-w-2xl text-muted-foreground">
        A selection of projects that showcase my work across front-end architecture, design systems, and full-stack web applications.
      </p>
      <div className="mt-10 grid gap-6 sm:grid-cols-2">
        {projects.map((project) => (
          <ProjectCard key={project.id} {...project} />
        ))}
      </div>
    </Section>
  );
}
