import { site } from "@/data/site";

function ArrowIcon() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 14 14"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M2 7h10M8 3.5 11.5 7 8 10.5" />
    </svg>
  );
}

function TerminalCard() {
  const rows: Array<[string, string]> = [
    ["whoami", "Shloka Deep — CS graduate, KIIT ’26"],
    ["focus", "systems · backends · graphics · games"],
    ["languages", "C · C++ · JavaScript · Python · SQL"],
    ["github", "github.com/EventfulLiasion"],
  ];
  return (
    <div
      className="overflow-hidden rounded-xl border border-black/10 bg-black/[0.03] font-mono text-[13px] leading-relaxed shadow-sm dark:border-white/10 dark:bg-white/[0.03]"
      role="img"
      aria-label="Terminal-style summary: Shloka Deep, systems and software focus"
    >
      <div className="flex items-center gap-1.5 border-b border-black/10 px-4 py-2.5 dark:border-white/10">
        <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" aria-hidden="true" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" aria-hidden="true" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" aria-hidden="true" />
        <span
          className="ml-2 text-xs"
          style={{ color: "color-mix(in srgb, currentColor 45%, transparent)" }}
        >
          shloka — zsh
        </span>
      </div>
      <div className="space-y-1.5 px-4 py-4">
        {rows.map(([cmd, out]) => (
          <p key={cmd} className="break-words">
            <span className="text-[var(--accent)]">$</span>{" "}
            <span style={{ color: "color-mix(in srgb, currentColor 60%, transparent)" }}>
              {cmd}
            </span>
            <br />
            <span>{out}</span>
          </p>
        ))}
        <p aria-hidden="true">
          <span className="text-[var(--accent)]">$</span>{" "}
          <span className="caret inline-block h-4 w-2 translate-y-0.5 bg-[var(--accent)]" />
        </p>
      </div>
    </div>
  );
}

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden" aria-labelledby="hero-heading">
      <div className="hero-grid absolute inset-0" aria-hidden="true" />
      <div className="relative mx-auto grid max-w-5xl gap-12 px-5 pb-20 pt-32 sm:px-8 sm:pt-36 lg:grid-cols-[1.5fr_1fr] lg:items-center lg:pb-28">
        <div>
          <p className="font-mono text-[13px] tracking-wide text-[var(--accent)]">
            {site.role}
          </p>
          <h1
            id="hero-heading"
            className="mt-4 text-balance text-4xl font-semibold leading-[1.08] tracking-tight sm:text-5xl lg:text-[3.4rem]"
          >
            I build software to learn how systems work.
          </h1>
          <p
            className="mt-5 max-w-xl text-base leading-relaxed sm:text-lg"
            style={{ color: "color-mix(in srgb, currentColor 72%, transparent)" }}
          >
            I’m Shloka Deep, a Computer Science graduate from KIIT University
            who enjoys building real things — REST APIs, a Redis-compatible
            server, a voxel engine, playable browser games — and figuring out
            what’s going on underneath.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#work"
              className="inline-flex items-center gap-2 rounded-full bg-[var(--foreground)] px-5 py-2.5 text-sm font-medium text-[var(--background)] transition-transform hover:-translate-y-0.5"
            >
              View selected work
              <ArrowIcon />
            </a>
            <a
              href={site.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border px-5 py-2.5 text-sm font-medium transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
              style={{ borderColor: "color-mix(in srgb, currentColor 22%, transparent)" }}
            >
              GitHub profile
            </a>
          </div>
          <dl className="mt-10 flex flex-wrap gap-x-10 gap-y-4">
            {[
              ["10", "public repositories"],
              ["06", "languages in use"],
              ["03", "live demos"],
            ].map(([value, label]) => (
              <div key={label}>
                <dt className="sr-only">{label}</dt>
                <dd className="font-mono text-2xl font-semibold">
                  {value}
                  <span className="text-[var(--accent)]">.</span>
                </dd>
                <dd
                  className="mt-1 text-[13px]"
                  style={{ color: "color-mix(in srgb, currentColor 60%, transparent)" }}
                >
                  {label}
                </dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="lg:pl-2">
          <TerminalCard />
          <p
            className="mt-3 font-mono text-xs"
            style={{ color: "color-mix(in srgb, currentColor 50%, transparent)" }}
          >
            Every project below links to its real repository.
          </p>
        </div>
      </div>
    </section>
  );
}
