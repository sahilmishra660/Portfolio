import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowDown, Github, Linkedin, Twitter } from "lucide-react";
import { motion } from "framer-motion";

import { Section } from "../components/Section";
import { ProjectCard } from "../components/ProjectCard";
import { SkillBadge } from "../components/SkillBadge";
import { TimelineItem } from "../components/TimelineItem";
import { ContactForm } from "../components/ContactForm";
import { Button } from "../components/ui/button";
import { personal, projects, skills, experience } from "../lib/portfolio-data";

const fadeInUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
};

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: `${personal.name} — ${personal.role}` },
      { name: "description", content: personal.tagline },
      { property: "og:title", content: `${personal.name} — ${personal.role}` },
      { property: "og:description", content: personal.tagline },
      { property: "og:url", content: "/" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: HomePage,
});

function HomePage() {
  return (
    <>
      {/* Hero */}
      <Section
        id="hero"
        className="relative flex items-center py-24 sm:py-32 lg:py-40"
        containerClassName="relative z-10"
      >
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-medium uppercase tracking-widest text-primary">
            {personal.role}
          </p>
          <h1 className="mt-4 font-heading text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
            Hi, I'm <span className="text-gradient">{personal.name}</span>.
          </h1>
          <p className="mt-6 text-lg leading-relaxed text-muted-foreground sm:text-xl">
            {personal.tagline}
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link to="/projects">
              <Button size="lg">View projects</Button>
            </Link>
            <Link to="/contact">
              <Button size="lg" variant="outline">
                Get in touch
              </Button>
            </Link>
          </div>
          <div className="mt-10 flex items-center justify-center gap-5">
            <SocialLink href={personal.social.github} icon={Github} label="GitHub" />
            <SocialLink href={personal.social.linkedin} icon={Linkedin} label="LinkedIn" />
            <SocialLink href={personal.social.twitter} icon={Twitter} label="Twitter" />
          </div>
        </div>

        <a
          href="#about"
          className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 text-muted-foreground transition-colors hover:text-foreground sm:block"
          aria-label="Scroll to about section"
        >
          <ArrowDown className="h-5 w-5 animate-bounce" />
        </a>
      </Section>

      {/* About */}
      <Section id="about" ariaLabelledby="about-heading" className="bg-secondary/30">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeInUp}
          transition={{ duration: 0.5 }}
          className="grid items-center gap-12 lg:grid-cols-2"
        >
          <div className="order-2 lg:order-1">
            <SectionHeading id="about-heading">About me</SectionHeading>
            <div className="mt-4 space-y-4 text-muted-foreground">
              {personal.bio.map((paragraph) => (
                <p key={paragraph} className="leading-relaxed">
                  {paragraph}
                </p>
              ))}
            </div>
            <div className="mt-6">
              <Link to="/about">
                <Button variant="link" className="px-0">
                  Read more about me
                </Button>
              </Link>
            </div>
          </div>
          <div className="order-1 lg:order-2">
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
        </motion.div>
      </Section>

      {/* Projects */}
      <Section id="projects" ariaLabelledby="projects-heading">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeInUp}
          transition={{ duration: 0.5 }}
        >
          <div className="flex items-end justify-between">
            <SectionHeading id="projects-heading">Featured projects</SectionHeading>
            <Link to="/projects" className="hidden text-sm font-medium text-primary hover:underline sm:block">
              View all
            </Link>
          </div>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-2">
            {projects.slice(0, 4).map((project) => (
              <ProjectCard key={project.id} {...project} />
            ))}
          </div>
          <div className="mt-8 text-center sm:hidden">
            <Link to="/projects">
              <Button variant="outline">View all projects</Button>
            </Link>
          </div>
        </motion.div>
      </Section>

      {/* Skills */}
      <Section id="skills" ariaLabelledby="skills-heading" className="bg-secondary/30">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeInUp}
          transition={{ duration: 0.5 }}
        >
          <SectionHeading id="skills-heading">Skills & tools</SectionHeading>
          <div className="mt-10 space-y-8">
            {skills.map((group) => (
              <div key={group.category}>
                <h3 className="font-heading text-lg font-medium text-foreground">
                  {group.category}
                </h3>
                <div className="mt-3 flex flex-wrap gap-3">
                  {group.items.map((item) => (
                    <SkillBadge key={item} name={item} />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </Section>

      {/* Experience */}
      <Section id="experience" ariaLabelledby="experience-heading">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeInUp}
          transition={{ duration: 0.5 }}
        >
          <SectionHeading id="experience-heading">Experience</SectionHeading>
          <div className="mt-10 space-y-10">
            {experience.map((job) => (
              <TimelineItem key={job.id} {...job} />
            ))}
          </div>
        </motion.div>
      </Section>

      {/* Contact */}
      <Section id="contact" ariaLabelledby="contact-heading" className="bg-secondary/30">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeInUp}
          transition={{ duration: 0.5 }}
          className="mx-auto max-w-2xl"
        >
          <SectionHeading id="contact-heading" className="text-center">
            Let's work together
          </SectionHeading>
          <p className="mt-4 text-center text-muted-foreground">
            Have a project, role, or idea in mind? Send me a message and I'll get back to you soon.
          </p>
          <div className="mt-8">
            <ContactForm email={personal.email} />
          </div>
        </motion.div>
      </Section>
    </>
  );
}

function SectionHeading({
  id,
  children,
  className,
}: {
  id: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <h2
      id={id}
      className={`font-heading text-3xl font-bold tracking-tight text-foreground sm:text-4xl ${className ?? ""}`}
    >
      {children}
    </h2>
  );
}

function SocialLink({
  href,
  icon: Icon,
  label,
}: {
  href: string;
  icon: React.ElementType;
  label: string;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="rounded-full p-2 text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
    >
      <Icon className="h-5 w-5" />
    </a>
  );
}
