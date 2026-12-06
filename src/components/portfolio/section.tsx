import type { ReactElement, ReactNode } from "react";

import { cn } from "@/lib/utils";

interface SectionProps {
  id: string;
  index: string;
  eyebrow: string;
  title: string;
  tinted?: boolean;
  children: ReactNode;
}

export function Section({
  id,
  index,
  eyebrow,
  title,
  tinted = false,
  children,
}: SectionProps): ReactElement {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className={cn("scroll-mt-16 py-16 sm:py-24 lg:py-28", tinted ? "bg-muted" : "bg-background")}
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <p className="font-mono text-[0.8125rem] font-medium tracking-widest sm:text-xs text-accent-ink uppercase">
          <span aria-hidden>{index} / </span>
          {eyebrow}
        </p>
        <h2
          id={`${id}-title`}
          className="mt-3 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl"
        >
          {title}
        </h2>
        <span aria-hidden className="mt-5 block h-1 w-12 rounded-full bg-accent" />
        <div className="mt-10 sm:mt-12">{children}</div>
      </div>
    </section>
  );
}
