import { projects, type Project } from "@/data/projects";
import { Reveal } from "./Reveal";

function GitHubIcon() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 16 16"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82a7.6 7.6 0 0 1 2-.27c.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.28.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8Z" />
    </svg>
  );
}

function PlayIcon() {
  return (
    <svg
      width="12"
      height="12"
      viewBox="0 0 12 12"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M3 1.8v8.4c0 .8.9 1.3 1.6.9l6.6-4.2c.6-.4.6-1.4 0-1.8L4.6.9C3.9.5 3 1 3 1.8Z" />
    </svg>
  );
}

function ExternalIcon() {
  return (
    <svg
      width="13"
      height="13"
      viewBox="0 0 14 14"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M5.5 2.5h-3v9h9v-3M8.5 2.5h3v3M11.2 2.8 6.5 7.5" />
    </svg>
  );
}

function TechList({ tech, name }: { tech: string[]; name: string }) {
  return (
    <ul className="flex flex-wrap gap-1.5" aria-label={`Technologies used in ${name}`}>
      {tech.map((t) => (
        <li
          key={t}
          className="rounded-md border border-black/10 px-2 py-0.5 font-mono text-[11.5px] dark:border-white/10"
          style={{ color: "color-mix(in srgb, currentColor 72%, transparent)" }}
        >
          {t}
        </li>
      ))}
    </ul>
  );
}

function ProjectCard({ project }: { project: Project }) {
  return (
    <article
      aria-labelledby={`project-${project.slug}`}
      className="group flex h-full flex-col rounded-2xl border border-black/10 bg-black/[0.015] p-6 transition-all hover:-translate-y-1 hover:border-[var(--accent)]/50 hover:shadow-lg dark:border-white/10 dark:bg-white/[0.02]"
    >
      <div className="flex items-center justify-between gap-3">
        <h3
          id={`project-${project.slug}`}
          className="text-xl font-semibold tracking-tight"
        >
          {project.name}
        </h3>
        {project.playable ? (
          <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-[var(--accent)]/50 px-2.5 py-0.5 font-mono text-[11px] text-[var(--accent)]">
            <PlayIcon />
            playable
          </span>
        ) : null}
      </div>
      <p
        className="mt-2 text-[15px] leading-relaxed"
        style={{ color: "color-mix(in srgb, currentColor 75%, transparent)" }}
      >
        {project.tagline}
      </p>
      <p
        className="mt-3 text-sm leading-relaxed"
        style={{ color: "color-mix(in srgb, currentColor 68%, transparent)" }}
      >
        <span className="font-medium text-current">Problem: </span>
        {project.problem}
      </p>
      <ul className="mt-3 space-y-2 text-sm leading-relaxed">
        {project.highlights.map((h) => (
          <li key={h} className="flex gap-2.5">
            <span className="mt-[8px] h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]" aria-hidden="true" />
            <span style={{ color: "color-mix(in srgb, currentColor 78%, transparent)" }}>
              {h}
            </span>
          </li>
        ))}
      </ul>
      <div className="mt-4">
        <TechList tech={project.tech} name={project.name} />
      </div>
      <div className="mt-5 flex flex-wrap items-center gap-3">
        {project.demo ? (
          <a
            href={project.demo}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full bg-[var(--accent)] px-4 py-1.5 text-sm font-semibold text-black transition-transform hover:-translate-y-0.5"
            aria-label={`${project.name} — ${project.demoLabel ?? "live demo"} (opens in new tab)`}
          >
            {project.playable ? <PlayIcon /> : <ExternalIcon />}
            {project.demoLabel ?? "Live demo"}
          </a>
        ) : null}
        <a
          href={project.github}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--accent)] underline-offset-4 hover:underline"
          aria-label={`${project.name} source code on GitHub (opens in new tab)`}
        >
          <GitHubIcon />
          Source
        </a>
      </div>
      <div className="mt-auto" />
    </article>
  );
}

export function Projects() {
  return (
    <section id="work" className="scroll-mt-24" aria-labelledby="work-heading">
      <div className="mx-auto max-w-5xl px-5 py-20 sm:px-8 sm:py-24">
        <Reveal>
          <p className="font-mono text-[13px] tracking-widest text-[var(--accent)]">
            01 — ALL WORK
          </p>
          <h2
            id="work-heading"
            className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl"
          >
            Everything I’ve built and shipped.
          </h2>
          <p
            className="mt-3 max-w-2xl leading-relaxed"
            style={{ color: "color-mix(in srgb, currentColor 70%, transparent)" }}
          >
            All ten of my public repositories — systems, backends, graphics and
            games. Two of the games are playable right in your browser; live
            links appear only where a demo genuinely exists.
          </p>
        </Reveal>
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {projects.map((project, i) => (
            <Reveal key={project.slug} delay={(i % 2) * 90}>
              <ProjectCard project={project} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
