import { Reveal } from "./Reveal";

function PlayIcon() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 12 12"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M3 1.8v8.4c0 .8.9 1.3 1.6.9l6.6-4.2c.6-.4.6-1.4 0-1.8L4.6.9C3.9.5 3 1 3 1.8Z" />
    </svg>
  );
}

interface Game {
  slug: string;
  name: string;
  blurb: string;
  controls: string[];
  playHref: string;
  sourceHref: string;
}

const games: Game[] = [
  {
    slug: "war-marines",
    name: "War Marines",
    blurb:
      "Retro FPS survival — raycasted corridors, waves of enemies, two rifles and a melee attack. Runs entirely in your browser.",
    controls: ["WASD move", "Mouse aim", "Click fire", "F melee", "R reload"],
    playHref: "https://eventfulliasion.github.io/retro-fps/",
    sourceHref: "https://github.com/EventfulLiasion/retro-fps",
  },
  {
    slug: "checkmate-lab",
    name: "Checkmate Lab",
    blurb:
      "Full chess against my own engine — negamax search, opening book, clocks, hints and post-game accuracy. Pick a side and go.",
    controls: ["Play White/Black", "10–30 min clocks", "Adjustable strength", "Hints"],
    playHref: "https://eventfulliasion.github.io/custom-chess-engine/",
    sourceHref: "https://github.com/EventfulLiasion/custom-chess-engine",
  },
];

/** The fun stuff, up front: both games are playable with one click. */
export function Play() {
  return (
    <section
      id="play"
      className="scroll-mt-24 border-y border-black/10 bg-black/[0.02] dark:border-white/10 dark:bg-white/[0.02]"
      aria-labelledby="play-heading"
    >
      <div className="mx-auto max-w-5xl px-5 py-16 sm:px-8 sm:py-20">
        <Reveal>
          <p className="font-mono text-[13px] tracking-widest text-[var(--accent)]">
            BONUS — NO BUILD STEP REQUIRED
          </p>
          <h2
            id="play-heading"
            className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl"
          >
            Bored already? Play something.
          </h2>
          <p
            className="mt-3 max-w-2xl leading-relaxed"
            style={{ color: "color-mix(in srgb, currentColor 70%, transparent)" }}
          >
            Not my most serious work — just the most fun. Both run entirely in
            your browser, no install, no signup.
          </p>
        </Reveal>
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {games.map((game, i) => (
            <Reveal key={game.slug} delay={i * 90}>
              <article
                aria-labelledby={`game-${game.slug}`}
                className="flex h-full flex-col rounded-2xl border border-black/10 p-6 transition-all hover:-translate-y-1 hover:border-[var(--accent)]/50 hover:shadow-lg dark:border-white/10"
              >
                <h3
                  id={`game-${game.slug}`}
                  className="text-xl font-semibold tracking-tight"
                >
                  {game.name}
                </h3>
                <p
                  className="mt-2 text-[15px] leading-relaxed"
                  style={{ color: "color-mix(in srgb, currentColor 72%, transparent)" }}
                >
                  {game.blurb}
                </p>
                <ul className="mt-4 flex flex-wrap gap-1.5" aria-label={`${game.name} controls`}>
                  {game.controls.map((c) => (
                    <li
                      key={c}
                      className="rounded-md border border-black/10 px-2 py-0.5 font-mono text-[11.5px] dark:border-white/15"
                      style={{
                        color: "color-mix(in srgb, currentColor 72%, transparent)",
                      }}
                    >
                      {c}
                    </li>
                  ))}
                </ul>
                <div className="mt-5 flex flex-wrap items-center gap-3">
                  <a
                    href={game.playHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-5 py-2 text-sm font-semibold text-black transition-transform hover:-translate-y-0.5"
                    aria-label={`Play ${game.name} now (opens in new tab)`}
                  >
                    <PlayIcon />
                    Play now
                  </a>
                  <a
                    href={game.sourceHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-current/60 underline-offset-4 hover:text-[var(--accent)] hover:underline"
                    aria-label={`${game.name} source code on GitHub (opens in new tab)`}
                  >
                    How it works
                  </a>
                </div>
                <div className="mt-auto" />
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
