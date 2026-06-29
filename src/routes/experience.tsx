import { createFileRoute } from "@tanstack/react-router";
import { Section } from "../components/Section";
import { TimelineItem } from "../components/TimelineItem";
import { personal, experience } from "../lib/portfolio-data";

export const Route = createFileRoute("/experience")({
  head: () => ({
    meta: [
      { title: `Experience — ${personal.name}` },
      { name: "description", content: `Work history and experience of ${personal.name}, ${personal.role.toLowerCase()}.` },
      { property: "og:title", content: `Experience — ${personal.name}` },
      { property: "og:description", content: `Work history and experience of ${personal.name}, ${personal.role.toLowerCase()}.` },
      { property: "og:url", content: "/experience" },
    ],
    links: [{ rel: "canonical", href: "/experience" }],
  }),
  component: ExperiencePage,
});

function ExperiencePage() {
  return (
    <Section className="py-16 sm:py-24">
      <h1 className="font-heading text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
        Experience
      </h1>
      <p className="mt-4 max-w-2xl text-muted-foreground">
        My professional journey so far — from early web development roles to leading front-end architecture for modern SaaS products.
      </p>
      <div className="mt-10 space-y-10">
        {experience.map((job) => (
          <TimelineItem key={job.id} {...job} />
        ))}
      </div>
    </Section>
  );
}
