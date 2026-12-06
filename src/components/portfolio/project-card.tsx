import type { ReactElement } from "react";

import type { Project } from "@/content/portfolio";

interface ProjectCardProps {
  project: Project;
  position: number;
}

export function ProjectCard({ project, position }: ProjectCardProps): ReactElement {
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-xl border border-border bg-card p-6 shadow-card transition-transform duration-200 hover:-translate-y-1 motion-reduce:transition-none motion-reduce:hover:translate-y-0">
      <span
        aria-hidden
        className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-accent transition-transform duration-300 group-hover:scale-x-100 motion-reduce:transition-none"
      />
      <p aria-hidden className="font-mono text-sm text-muted-foreground">
        {String(position).padStart(2, "0")}
      </p>
      <h3 className="mt-3 text-xl leading-snug font-semibold text-foreground md:min-h-[3.5rem]">
        {project.title}
      </h3>
      <p className="mt-3 pb-6 text-[0.95rem] leading-relaxed text-muted-foreground">
        {project.description}
      </p>
      <ul
        aria-label="Technologies"
        className="mt-auto flex flex-wrap gap-2 border-t border-border pt-4"
      >
        {project.tags.map((tag) => (
          <li
            key={tag}
            className="rounded-md bg-secondary px-2.5 py-1 font-mono text-[0.8125rem] font-medium sm:text-xs text-secondary-foreground"
          >
            {tag}
          </li>
        ))}
      </ul>
    </article>
  );
}
