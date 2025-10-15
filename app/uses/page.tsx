import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Uses · Julio Lemos",
  description: "Hardware, software, and everyday tools behind my work.",
};

export default function Uses() {
  return (
    <section>
      <header className="mb-10 text-center">
        <h1 className="font-display text-4xl md:text-5xl font-extrabold dark:text-slate-300 tracking-tight">
          What I Use
        </h1> <br/>
        <p className="font-display mt-3 text-base text-slate-600 dark:text-slate-300 max-w-2xl mx-auto">
          A living list of the hardware, software, and everyday tools behind my work.
        </p>
      </header>
      <br/>

      <div className="grid gap-6 md:gap-8 md:grid-cols-2">
        <section className="rounded-2xl border border-green-200 bg-green-50 dark:border-green-700 dark:bg-green-900/40 p-6 shadow-sm">
          <h2 className="text-xl font-semibold">💻 Hardware</h2>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">Daily drivers on my desk.</p>
          <ul className="mt-4 space-y-3">
            <li className="flex gap-3">
              <span className="mt-1">•</span>
              <div>
                <p className="font-medium">MacBook Pro 14&quot; (Apple Silicon)</p>
                <p className="text-sm text-slate-600 dark:text-slate-300">
                  32GB RAM — quiet, efficient, great battery for travel.
                </p>
              </div>
            </li>
            <li className="flex gap-3">
              <span className="mt-1">•</span>
              <div>
                <p className="font-medium">LG UltraWide Monitor</p>
                <p className="text-sm text-slate-600 dark:text-slate-300">
                  Side-by-side coding + docs without window juggling.
                </p>
              </div>
            </li>
            <li className="flex gap-3">
              <span className="mt-1">•</span>
              <div>
                <p className="font-medium">Keychron K6 Mechanical Keyboard</p>
                <p className="text-sm text-slate-600 dark:text-slate-300">
                  Hot-swappable; tactile switches for comfortable typing.
                </p>
              </div>
            </li>
            <li className="flex gap-3">
              <span className="mt-1">•</span>
              <div>
                <p className="font-medium">Logitech MX Master 3</p>
                <p className="text-sm text-slate-600 dark:text-slate-300">
                  Thumb wheel + great ergonomics for long sessions.
                </p>
              </div>
            </li>
          </ul>
        </section>

        <section className="rounded-2xl border border-green-200 bg-green-50 dark:border-green-700 dark:bg-green-900/40 p-6 shadow-sm">
          <h2 className="text-xl font-semibold">⚙️ Software</h2>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">Core apps and setup.</p>
          <ul className="mt-4 space-y-3">
            {[
              ["VS Code", "Extensions: ESLint, Prettier, Tailwind CSS IntelliSense."],
              ["Terminal: iTerm2 / Warp + Zsh", "Aliases for git & npm; autosuggestions for speed."],
              ["Next.js + Tailwind CSS", "App Router, server components, and utility-first styling."],
              ["Figma", "Wireframes and quick UI mockups before coding."],
            ].map(([name, desc]) => (
              <li key={name} className="flex gap-3">
                <span className="mt-1">•</span>
                <div>
                  <p className="font-medium">{name}</p>
                  <p className="text-sm text-slate-600 dark:text-slate-300">{desc}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section className="rounded-2xl border border-green-200 bg-green-50 dark:border-green-700 dark:bg-green-900/40 p-6 shadow-sm">
          <h2 className="text-xl font-semibold">🎧 Everyday</h2>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">Productivity and rituals.</p>
          <ul className="mt-4 space-y-3">
            {[
              ["Notion", "Tasks, docs, and lightweight project hubs."],
              ["Obsidian", "Personal knowledge base with backlinks & daily notes."],
              ["Spotify", "Focus playlists and podcast breaks."],
              ["Slack & Discord", "Team chat, communities, and quick feedback loops."],
            ].map(([name, desc]) => (
              <li key={name} className="flex gap-3">
                <span className="mt-1">•</span>
                <div>
                  <p className="font-medium">{name}</p>
                  <p className="text-sm text-slate-600 dark:text-slate-300">{desc}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section className="rounded-2xl border border-green-200 bg-green-50 dark:border-green-700 dark:bg-green-900/40 p-6 shadow-sm">
          <h2 className="text-xl font-semibold">🛠️ Dev Environment</h2>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">Bits that make local dev smooth.</p>
          <ul className="mt-4 space-y-3">
            {[
              ["Node.js (LTS) + pnpm/npm", "LTS for stability; scripts for format, lint, test, build."],
              ["ESLint + Prettier", "Consistent style and quick CI checks."],
              ["Vitest / Jest + Playwright", "Unit and e2e coverage without slowing dev flow."],
            ].map(([name, desc]) => (
              <li key={name} className="flex gap-3">
                <span className="mt-1">•</span>
                <div>
                  <p className="font-medium">{name}</p>
                  <p className="text-sm text-slate-600 dark:text-slate-300">{desc}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>
      </div>

      <p className="mt-10 text-xs text-slate-500 dark:text-slate-400">
        Last updated {new Date().toLocaleDateString()} — this page changes as my setup evolves.
      </p>
    </section>
  );
}
