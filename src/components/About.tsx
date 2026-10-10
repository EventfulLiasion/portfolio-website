import { Reveal } from "./Reveal";

const exploring = [
  "Networked systems & wire protocols",
  "Database internals & persistence",
  "Real-time rendering",
  "Game AI & search",
];

export function About() {
  return (
    <section
      id="about"
      className="scroll-mt-24 border-y border-black/10 bg-black/[0.02] dark:border-white/10 dark:bg-white/[0.02]"
      aria-labelledby="about-heading"
    >
      <div className="mx-auto max-w-5xl px-5 py-20 sm:px-8 sm:py-24">
        <Reveal>
          <p className="font-mono text-[13px] tracking-widest text-[var(--accent)]">
            02 — ABOUT
          </p>
          <h2
            id="about-heading"
            className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl"
          >
            A developer who likes building things.
          </h2>
        </Reveal>
        <div className="mt-8 grid gap-10 lg:grid-cols-[1.4fr_1fr]">
          <Reveal>
            <div
              className="space-y-4 leading-relaxed"
              style={{ color: "color-mix(in srgb, currentColor 78%, transparent)" }}
            >
              <p>
                I’m a Computer Science graduate from KIIT University (B.Tech,
                2022–2026) with hands-on experience building backend systems,
                web applications, and browser-based game engines. Most of my
                learning happens by building: a work-management API to learn
                auth and concurrency, a Redis-compatible server to learn
                protocols and storage, a voxel engine to learn rendering, a
                chess engine to learn search.
              </p>
              <p>
                I work across the stack — Node.js, Express, React and
                PostgreSQL on the web side, C++ and C# on the systems side —
                and I care about the unglamorous parts: integration tests,
                honest failure modes, and READMEs that tell you how to actually
                run things. Along the way I’ve solved 200+ LeetCode problems
                in C++, from binary search to graph algorithms and DP.
              </p>
              <p>
                Right now I’m looking for my first full-time software role, where
                I can keep learning how real systems are built and contribute to
                them.
              </p>
            </div>
          </Reveal>
          <Reveal delay={120}>
            <div className="rounded-2xl border border-black/10 p-6 dark:border-white/10">
              <h3 className="font-mono text-xs tracking-widest text-[var(--accent)]">
                CURRENTLY EXPLORING
              </h3>
              <ul className="mt-4 space-y-3">
                {exploring.map((item) => (
                  <li key={item} className="flex items-center gap-3 text-[15px]">
                    <span
                      className="h-px w-6 bg-[var(--accent)]"
                      aria-hidden="true"
                    />
                    {item}
                  </li>
                ))}
              </ul>
              <h3 className="mt-6 font-mono text-xs tracking-widest text-[var(--accent)]">
                EDUCATION
              </h3>
              <p className="mt-3 text-[15px] leading-relaxed">
                B.Tech, Computer Science — KIIT University
                <br />
                <span
                  style={{ color: "color-mix(in srgb, currentColor 60%, transparent)" }}
                >
                  2022 – 2026
                </span>
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
