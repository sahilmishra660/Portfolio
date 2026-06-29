import { createFileRoute } from "@tanstack/react-router";
import { Github, Linkedin, Mail, Twitter } from "lucide-react";
import { Section } from "../components/Section";
import { ContactForm } from "../components/ContactForm";
import { personal } from "../lib/portfolio-data";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: `Contact — ${personal.name}` },
      { name: "description", content: `Get in touch with ${personal.name}, ${personal.role.toLowerCase()}.` },
      { property: "og:title", content: `Contact — ${personal.name}` },
      { property: "og:description", content: `Get in touch with ${personal.name}, ${personal.role.toLowerCase()}.` },
      { property: "og:url", content: "/contact" },
    ],
    links: [{ rel: "canonical", href: "/contact" }],
  }),
  component: ContactPage,
});

function ContactPage() {
  return (
    <Section className="py-16 sm:py-24">
      <div className="mx-auto max-w-2xl text-center">
        <h1 className="font-heading text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
          Get in touch
        </h1>
        <p className="mt-4 text-muted-foreground">
          Have a project, opportunity, or just want to say hello? I'd love to hear from you.
        </p>
      </div>
      <div className="mx-auto mt-10 max-w-2xl">
        <ContactForm email={personal.email} />
      </div>
      <div className="mx-auto mt-12 flex max-w-2xl flex-wrap items-center justify-center gap-6">
        <SocialLink href={`mailto:${personal.email}`} icon={Mail} label="Email" text={personal.email} />
        <SocialLink href={personal.social.github} icon={Github} label="GitHub" text="GitHub" />
        <SocialLink href={personal.social.linkedin} icon={Linkedin} label="LinkedIn" text="LinkedIn" />
        <SocialLink href={personal.social.twitter} icon={Twitter} label="Twitter" text="Twitter" />
      </div>
    </Section>
  );
}

function SocialLink({
  href,
  icon: Icon,
  label,
  text,
}: {
  href: string;
  icon: React.ElementType;
  label: string;
  text: string;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="inline-flex items-center gap-2 rounded-lg border border-border bg-card px-4 py-3 text-sm font-medium text-card-foreground transition-colors hover:bg-secondary"
    >
      <Icon className="h-4 w-4 text-primary" />
      {text}
    </a>
  );
}
