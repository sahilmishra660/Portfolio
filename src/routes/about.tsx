import { createFileRoute } from "@tanstack/react-router";
import { Section } from "../components/Section";
import { personal } from "../lib/portfolio-data";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: `About — ${personal.name}` },
      { name: "description", content: `Learn more about ${personal.name}, a ${personal.role.toLowerCase()}.` },
      { property: "og:title", content: `About — ${personal.name}` },
      { property: "og:description", content: `Learn more about ${personal.name}, a ${personal.role.toLowerCase()}.` },
      { property: "og:url", content: "/about" },
    ],
    links: [{ rel: "canonical", href: "/about" }],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <Section className="py-16 sm:py-24">
      <div className="grid gap-12 lg:grid-cols-2">
        <div>
          <h1 className="font-heading text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
            About me
          </h1>
          <div className="mt-6 space-y-4 text-muted-foreground">
            {personal.bio.map((paragraph) => (
              <p key={paragraph} className="leading-relaxed">
                {paragraph}
              </p>
            ))}
          </div>
          <dl className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <dt className="text-sm font-medium text-muted-foreground">Location</dt>
              <dd className="mt-1 text-foreground">{personal.location}</dd>
            </div>
            <div>
              <dt className="text-sm font-medium text-muted-foreground">Email</dt>
              <dd className="mt-1">
                <a href={`mailto:${personal.email}`} className="text-primary hover:underline">
                  {personal.email}
                </a>
              </dd>
            </div>
          </dl>
        </div>
        <div className="relative overflow-hidden rounded-2xl border border-border bg-card glow">
          <img
            src={personal.image}
            alt={`Portrait of ${personal.name}`}
            className="aspect-square w-full object-cover"
            width={1024}
            height={1024}
          />
        </div>
      </div>
    </Section>
  );
}
