import { site } from "@/data/site";
import { Reveal } from "./Reveal";

// Static so the page prerenders deterministically; bump once a year.
const COPYRIGHT_YEAR = 2026;

function ContactButton({
  href,
  label,
  sub,
  enabled,
  hint,
}: {
  href: string;
  label: string;
  sub: string;
  enabled: boolean;
  hint?: string;
}) {
  if (!enabled) {
    return (
      <div
        className="rounded-2xl border border-dashed border-black/20 p-5 dark:border-white/20"
        aria-label={`${label} not configured yet`}
      >
        <p className="font-medium">{label}</p>
        <p
          className="mt-1 font-mono text-xs"
          style={{ color: "color-mix(in srgb, currentColor 55%, transparent)" }}
        >
          {hint ?? `Add yours in src/data/site.ts`}
        </p>
      </div>
    );
  }
  const external = href.startsWith("http");
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className="group rounded-2xl border border-black/10 p-5 transition-all hover:-translate-y-0.5 hover:border-[var(--accent)]/60 dark:border-white/10"
    >
      <p className="font-medium group-hover:text-[var(--accent)]">{label}</p>
      <p
        className="mt-1 break-all font-mono text-xs"
        style={{ color: "color-mix(in srgb, currentColor 60%, transparent)" }}
      >
        {sub}
      </p>
    </a>
  );
}

export function Contact() {
  return (
    <>
      <section
        id="contact"
        className="scroll-mt-24 border-t border-black/10 bg-black/[0.02] dark:border-white/10 dark:bg-white/[0.02]"
        aria-labelledby="contact-heading"
      >
        <div className="mx-auto max-w-5xl px-5 py-20 sm:px-8 sm:py-24">
          <Reveal>
            <p className="font-mono text-[13px] tracking-widest text-[var(--accent)]">
              04 — CONTACT
            </p>
            <h2
              id="contact-heading"
              className="mt-3 max-w-xl text-3xl font-semibold tracking-tight sm:text-4xl"
            >
              If you’re building systems, let’s talk.
            </h2>
            <p
              className="mt-3 max-w-2xl leading-relaxed"
              style={{ color: "color-mix(in srgb, currentColor 70%, transparent)" }}
            >
              I’m looking for a first full-time software role and always happy
              to talk shop with other developers. Email is the fastest way to
              reach me — and everything I’ve built is on GitHub.
            </p>
          </Reveal>
          <Reveal delay={100}>
            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              <ContactButton
                href={site.github}
                label="GitHub"
                sub="github.com/EventfulLiasion"
                enabled
              />
              <ContactButton
                href={`mailto:${site.email}`}
                label="Email"
                sub={site.email}
                enabled
              />
              <ContactButton
                href={site.phoneHref}
                label="Phone"
                sub={site.phoneDisplay}
                enabled
              />
              <ContactButton
                href={site.linkedin}
                label="LinkedIn"
                sub="linkedin.com/in/shloka-deep"
                enabled
              />
              <ContactButton
                href={site.leetcode}
                label="LeetCode"
                sub="leetcode.com/EventfulLiasion"
                enabled
              />
            </div>
          </Reveal>
        </div>
      </section>
      <footer className="border-t border-black/10 dark:border-white/10">
        <div className="mx-auto flex max-w-5xl flex-col gap-2 px-5 py-8 text-sm sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <p
            style={{ color: "color-mix(in srgb, currentColor 60%, transparent)" }}
          >
            © {COPYRIGHT_YEAR} {site.name} ·{" "}
            <a
              href={site.github}
              target="_blank"
              rel="noopener noreferrer"
              className="underline-offset-4 hover:text-[var(--accent)] hover:underline"
            >
              @{site.handle}
            </a>
          </p>
          <p
            className="font-mono text-xs"
            style={{ color: "color-mix(in srgb, currentColor 50%, transparent)" }}
          >
            Built with Next.js + Tailwind · dark & light themes
          </p>
        </div>
      </footer>
    </>
  );
}
