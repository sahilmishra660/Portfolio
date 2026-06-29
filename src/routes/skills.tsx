import { createFileRoute } from "@tanstack/react-router";
import { Section } from "../components/Section";
import { SkillBadge } from "../components/SkillBadge";
import { personal, skills } from "../lib/portfolio-data";

export const Route = createFileRoute("/skills")({
  head: () => ({
    meta: [
      { title: `Skills — ${personal.name}` },
      { name: "description", content: `Technologies and skills used by ${personal.name}, ${personal.role.toLowerCase()}.` },
      { property: "og:title", content: `Skills — ${personal.name}` },
      { property: "og:description", content: `Technologies and skills used by ${personal.name}, ${personal.role.toLowerCase()}.` },
      { property: "og:url", content: "/skills" },
    ],
    links: [{ rel: "canonical", href: "/skills" }],
  }),
  component: SkillsPage,
});

function SkillsPage() {
  return (
    <Section className="py-16 sm:py-24">
      <h1 className="font-heading text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
        Skills & tools
      </h1>
      <p className="mt-4 max-w-2xl text-muted-foreground">
        My technical stack and the areas I specialize in. I enjoy learning new tools and choosing the right one for each challenge.
      </p>
      <div className="mt-10 space-y-10">
        {skills.map((group) => (
          <div key={group.category}>
            <h2 className="font-heading text-2xl font-semibold text-foreground">
              {group.category}
            </h2>
            <div className="mt-4 flex flex-wrap gap-3">
              {group.items.map((item) => (
                <SkillBadge key={item} name={item} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}
