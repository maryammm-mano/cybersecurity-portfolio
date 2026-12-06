import { createFileRoute } from "@tanstack/react-router";
import { Award, GraduationCap } from "lucide-react";
import type { ReactElement } from "react";

import { Hero } from "@/components/portfolio/hero";
import { LinkedInIcon } from "@/components/portfolio/linkedin-icon";
import { ProjectCard } from "@/components/portfolio/project-card";
import { Section } from "@/components/portfolio/section";
import { SiteHeader } from "@/components/portfolio/site-header";
import { achievement, education, profile, projects, skillGroups } from "@/content/portfolio";

const pageTitle = "Maryam Munir | Cybersecurity Student Portfolio";
const pageDescription =
  "Portfolio of Maryam Munir, a BS Cybersecurity student at Air University, Islamabad: education, technical skills, security projects and achievements.";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: pageTitle },
      { name: "description", content: pageDescription },
      { property: "og:title", content: pageTitle },
      { property: "og:description", content: pageDescription },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const glance = [
  { label: "Program", value: profile.program },
  { label: "University", value: profile.university },
  { label: "Currently", value: profile.currentSemester },
  { label: "Interest", value: profile.interest },
];

function About(): ReactElement {
  return (
    <Section
      id="about"
      index="01"
      eyebrow="About me"
      title="Curious about how attacks leave traces"
    >
      <div className="grid gap-10 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
        <div className="space-y-5 text-lg leading-relaxed text-muted-foreground">
          {profile.about.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
        <dl className="divide-y divide-border rounded-xl border border-border bg-card px-6 shadow-card">
          {glance.map((item) => (
            <div key={item.label} className="py-4">
              <dt className="font-mono text-[0.8125rem] tracking-widest sm:text-xs text-muted-foreground uppercase">
                {item.label}
              </dt>
              <dd className="mt-1 font-medium text-foreground">{item.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </Section>
  );
}

function Education(): ReactElement {
  return (
    <Section id="education" index="02" eyebrow="Education" title="Academic background" tinted>
      <ol className="space-y-5">
        {education.map((entry) => (
          <li
            key={entry.qualification}
            className="grid gap-4 rounded-xl border border-border bg-card p-6 shadow-card sm:grid-cols-[auto_minmax(0,1fr)_auto] sm:items-center sm:gap-6"
          >
            <span className="flex size-12 shrink-0 items-center justify-center rounded-lg bg-secondary text-primary">
              <GraduationCap className="size-6" aria-hidden />
            </span>
            <div className="min-w-0">
              <h3 className="text-xl font-semibold text-foreground">{entry.qualification}</h3>
              <p className="mt-1 text-muted-foreground">{entry.institution}</p>
              {entry.note === undefined ? null : (
                <p className="mt-2 text-sm font-medium text-accent-ink">{entry.note}</p>
              )}
            </div>
            <p className="font-mono text-sm text-muted-foreground">{entry.period}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}

function Skills(): ReactElement {
  return (
    <Section
      id="skills"
      index="03"
      eyebrow="Technical skills"
      title="Tools and languages I work with"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        {skillGroups.map((group) => (
          <div
            key={group.category}
            className="rounded-xl border border-border bg-card p-6 shadow-card"
          >
            <h3 className="text-xl font-semibold text-foreground">{group.category}</h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {group.skills.map((skill) => (
                <li
                  key={skill}
                  className="rounded-full border border-border bg-background px-3.5 py-1.5 text-sm font-medium text-foreground"
                >
                  {skill}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}

function Projects(): ReactElement {
  return (
    <Section id="projects" index="04" eyebrow="Projects" title="Things I have built" tinted>
      <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((project, position) => (
          <li key={project.title}>
            <ProjectCard project={project} position={position + 1} />
          </li>
        ))}
      </ul>
    </Section>
  );
}

function Achievements(): ReactElement {
  return (
    <Section
      id="achievements"
      index="05"
      eyebrow="Certifications and achievements"
      title="Competitions"
    >
      <article className="grid gap-5 rounded-xl border border-border bg-card p-6 shadow-card sm:grid-cols-[auto_minmax(0,1fr)] sm:p-8">
        <span className="flex size-12 shrink-0 items-center justify-center rounded-lg bg-accent text-accent-foreground">
          <Award className="size-6" aria-hidden />
        </span>
        <div className="min-w-0">
          <h3 className="text-xl font-semibold text-foreground">{achievement.title}</h3>
          <p className="mt-1 text-muted-foreground">{achievement.place}</p>
          <p className="mt-3 inline-flex rounded-md bg-secondary px-2.5 py-1 font-mono text-[0.8125rem] font-medium text-secondary-foreground sm:text-xs">
            {achievement.award}
          </p>
          <p className="mt-4 leading-relaxed text-muted-foreground">{achievement.description}</p>
        </div>
      </article>
    </Section>
  );
}

function Contact(): ReactElement {
  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="scroll-mt-16 bg-hero py-16 text-hero-foreground sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-3xl px-5 text-center sm:px-8">
        <p className="font-mono text-[0.8125rem] font-medium tracking-widest text-accent uppercase sm:text-xs">
          <span aria-hidden>06 / </span>
          Contact
        </p>
        <h2 id="contact-title" className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
          Let&apos;s connect
        </h2>
        <span aria-hidden className="mx-auto mt-5 block h-1 w-12 rounded-full bg-accent" />
        <p className="mx-auto mt-8 max-w-xl text-lg leading-relaxed text-hero-muted">
          {profile.contactMessage}
        </p>
        <a
          href={profile.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-9 inline-flex items-center gap-3 rounded-lg bg-accent px-6 py-3.5 font-semibold text-accent-foreground transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        >
          <LinkedInIcon />
          Connect on LinkedIn
        </a>
      </div>
    </section>
  );
}

function Index(): ReactElement {
  return (
    <div className="min-h-screen bg-background">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-md focus:bg-accent focus:px-4 focus:py-2 focus:text-accent-foreground"
      >
        Skip to content
      </a>
      <SiteHeader />
      <main id="main">
        <Hero />
        <About />
        <Education />
        <Skills />
        <Projects />
        <Achievements />
        <Contact />
      </main>
      <footer className="border-t border-hero-border bg-hero px-5 py-6 text-center text-sm text-hero-muted">
        {profile.name} · {profile.role}, {profile.university}
      </footer>
    </div>
  );
}
