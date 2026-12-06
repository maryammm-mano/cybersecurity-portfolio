import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import type { ReactElement } from "react";

import { profile } from "@/content/portfolio";

import { LinkedInIcon } from "./linkedin-icon";

interface TerminalLine {
  command: string;
  output: string;
}

const terminalLines: Array<TerminalLine> = [
  { command: "whoami", output: "maryam munir" },
  { command: "cat program.txt", output: "BS Cybersecurity, Air University" },
  { command: "ls tools/", output: "nmap  burpsuite  wireshark  kali" },
  { command: "cat interest.txt", output: "digital forensics" },
];

function Terminal(): ReactElement {
  return (
    <div
      aria-hidden
      className="overflow-hidden rounded-xl border border-hero-border bg-hero-raised shadow-card"
    >
      <div className="flex items-center gap-2 border-b border-hero-border px-4 py-3">
        <span className="size-2.5 rounded-full bg-hero-muted/40" />
        <span className="size-2.5 rounded-full bg-hero-muted/40" />
        <span className="size-2.5 rounded-full bg-accent" />
        <span className="ml-2 font-mono text-xs text-hero-muted">maryam@kali: ~</span>
      </div>
      <div className="space-y-4 p-5 font-mono text-sm leading-relaxed">
        {terminalLines.map((line) => (
          <div key={line.command}>
            <p className="text-hero-foreground">
              <span className="text-accent">$ </span>
              {line.command}
            </p>
            <p className="text-hero-muted">{line.output}</p>
          </div>
        ))}
        <p className="text-hero-foreground">
          <span className="text-accent">$ </span>
          <span className="inline-block h-4 w-2 translate-y-0.5 bg-hero-foreground/80" />
        </p>
      </div>
    </div>
  );
}

export function Hero(): ReactElement {
  return (
    <section
      id="home"
      aria-labelledby="home-title"
      className="relative scroll-mt-16 overflow-hidden bg-hero text-hero-foreground"
    >
      <div aria-hidden className="hero-grid absolute inset-0" />
      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 py-14 sm:px-8 sm:py-24 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:py-28">
        <div className="min-w-0">
          <p className="inline-flex items-center gap-2 rounded-full border border-hero-border px-3 py-1 font-mono text-[0.8125rem] text-hero-muted sm:text-sm">
            <span aria-hidden className="size-1.5 shrink-0 rounded-full bg-accent" />
            {profile.role} · {profile.currentSemester}
          </p>
          <h1
            id="home-title"
            className="mt-6 text-5xl leading-[1.05] font-bold tracking-tight sm:text-6xl lg:text-7xl"
          >
            {profile.name}
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-hero-foreground/90 sm:text-[1.375rem]">
            {profile.intro}
          </p>
          <div className="mt-8 flex flex-wrap gap-3 sm:mt-10">
            <Link
              to="/"
              hash="projects"
              className="inline-flex items-center gap-2 rounded-lg bg-accent px-5 py-3 text-sm font-semibold text-accent-foreground transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              View projects
              <ArrowRight className="size-4" aria-hidden />
            </Link>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-hero-border px-5 py-3 text-sm font-semibold text-hero-foreground transition-colors hover:bg-hero-raised focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              <LinkedInIcon className="size-4" />
              LinkedIn
            </a>
          </div>
        </div>
        <Terminal />
      </div>
    </section>
  );
}
