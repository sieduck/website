"use client";

import { motion } from "framer-motion";
import { projects, type Project } from "@/lib/projects";
import { SectionHeading } from "@/components/section-heading";

function GithubIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className="h-4 w-4"
      aria-hidden
    >
      <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.55v-1.94c-3.2.7-3.87-1.54-3.87-1.54-.52-1.33-1.28-1.68-1.28-1.68-1.04-.72.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.03 1.75 2.69 1.25 3.34.95.1-.74.4-1.25.72-1.54-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.28 1.18-3.09-.12-.29-.51-1.46.11-3.05 0 0 .96-.31 3.15 1.18a10.9 10.9 0 0 1 5.74 0c2.19-1.49 3.15-1.18 3.15-1.18.62 1.59.23 2.76.11 3.05.74.81 1.18 1.83 1.18 3.09 0 4.41-2.69 5.38-5.26 5.66.41.36.78 1.05.78 2.13v3.16c0 .3.21.67.8.55A11.52 11.52 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
    </svg>
  );
}

function ArrowIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-4 w-4 transition-transform group-hover/link:translate-x-1"
      aria-hidden
    >
      <path d="M5 12h14" />
      <path d="m12 5 7 7-7 7" />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="mt-1 h-3.5 w-3.5 shrink-0 text-accent"
      aria-hidden
    >
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{
        duration: 0.45,
        delay: (index % 3) * 0.08,
        ease: [0.16, 1, 0.3, 1],
      }}
      whileHover={{ y: -6 }}
      className="group flex flex-col rounded-xl border border-border bg-card p-6 shadow-sm transition-shadow duration-200 hover:border-accent hover:shadow-lg"
    >
      <div className="mb-4 flex items-center justify-between gap-4">
        <span className="rounded-full border border-border bg-muted px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-secondary">
          {project.category}
        </span>
        {project.demo ? (
          <span className="flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-accent">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden />
            Live demo
          </span>
        ) : null}
      </div>

      <h3 className="font-heading text-2xl font-semibold tracking-tight text-foreground">
        {project.title}
      </h3>
      <p className="mt-3 text-sm leading-relaxed text-secondary">
        {project.description}
      </p>

      <ul className="mt-5 flex-1 space-y-2 border-t border-border pt-5">
        {project.highlights.map((highlight) => (
          <li
            key={highlight}
            className="flex gap-2 text-sm leading-relaxed text-foreground/80"
          >
            <CheckIcon />
            {highlight}
          </li>
        ))}
      </ul>

      <div className="mt-5 flex flex-wrap gap-2">
        {project.tags.map((tag) => (
          <span
            key={tag}
            className="rounded bg-muted px-2 py-1 font-mono text-[11px] text-secondary"
          >
            {tag}
          </span>
        ))}
      </div>

      <div className="mt-6 flex items-center justify-between border-t border-border pt-5">
        <a
          href={project.github}
          target="_blank"
          rel="noopener noreferrer"
          className="group/link inline-flex cursor-pointer items-center gap-2 text-sm font-medium text-foreground transition-colors hover:text-accent"
        >
          <GithubIcon />
          Source
          <ArrowIcon />
        </a>
        {project.demo ? (
          <a
            href={project.demo}
            target="_blank"
            rel="noopener noreferrer"
            className="group/link inline-flex cursor-pointer items-center gap-2 text-sm font-medium text-accent transition-colors hover:text-foreground"
          >
            Try it
            <ArrowIcon />
          </a>
        ) : null}
      </div>
    </motion.article>
  );
}

export function Projects() {
  return (
    <section id="projects" className="border-t border-border bg-muted/40">
      <div className="mx-auto max-w-content px-6 py-24 sm:py-32">
        <SectionHeading
          eyebrow="Projects"
          title="Selected work"
          description="Pinned projects from my GitHub."
        />

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, i) => (
            <ProjectCard key={project.title} project={project} index={i} />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-12 text-center"
        >
          <a
            href="https://github.com/sieduck"
            target="_blank"
            rel="noopener noreferrer"
            className="group/link inline-flex cursor-pointer items-center gap-2 rounded-lg border border-border bg-card px-6 py-3 text-sm font-medium text-foreground transition-colors hover:border-accent hover:text-accent"
          >
            <GithubIcon />
            More on GitHub
            <ArrowIcon />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
