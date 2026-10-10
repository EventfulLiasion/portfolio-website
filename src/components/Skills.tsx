import { skillGroups } from "@/data/skills";
import { Reveal } from "./Reveal";

export function Skills() {
  return (
    <section id="skills" className="scroll-mt-24" aria-labelledby="skills-heading">
      <div className="mx-auto max-w-5xl px-5 py-20 sm:px-8 sm:py-24">
        <Reveal>
          <p className="font-mono text-[13px] tracking-widest text-[var(--accent)]">
            03 — TECHNICAL SKILLS
          </p>
          <h2
            id="skills-heading"
            className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl"
          >
            What I’ve built with.
          </h2>
          <p
            className="mt-3 max-w-2xl leading-relaxed"
            style={{ color: "color-mix(in srgb, currentColor 70%, transparent)" }}
          >
            Taken from my resume and the projects above — grouped by exposure,
            not mastery. Edit anytime in{" "}
            <code className="rounded bg-black/[0.06] px-1.5 py-0.5 font-mono text-[0.85em] dark:bg-white/[0.08]">
              src/data/skills.ts
            </code>
            .
          </p>
        </Reveal>
        <div className="mt-10 grid gap-6 sm:grid-cols-2">
          {skillGroups.map((group, i) => (
            <Reveal key={group.title} delay={(i % 2) * 90}>
              <div className="h-full rounded-2xl border border-black/10 p-6 dark:border-white/10">
                <h3 className="text-lg font-semibold tracking-tight">
                  {group.title}
                </h3>
                <p
                  className="mt-0.5 font-mono text-xs"
                  style={{ color: "color-mix(in srgb, currentColor 55%, transparent)" }}
                >
                  {group.note}
                </p>
                <ul className="mt-4 flex flex-wrap gap-2" aria-label={group.title}>
                  {group.items.map((skill) => (
                    <li
                      key={skill}
                      className="rounded-full bg-black/[0.05] px-3 py-1 text-[13px] transition-colors hover:bg-[var(--accent)] hover:text-black dark:bg-white/[0.06] dark:hover:text-black"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
