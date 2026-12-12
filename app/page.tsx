import packageJson from "../package.json";

const technologies = ["Next.js", "React", "TypeScript", "Tailwind CSS", "Docker"];

export default function Home() {
  return (
    <main className="relative isolate flex min-h-screen items-center overflow-hidden px-6 py-16 sm:px-10 lg:px-16">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute -right-32 -top-48 h-[34rem] w-[34rem] rounded-full bg-cyan-400/10 blur-[120px]" />
        <div className="absolute -bottom-64 -left-40 h-[34rem] w-[34rem] rounded-full bg-indigo-500/10 blur-[130px]" />
      </div>

      <div className="mx-auto grid w-full max-w-6xl gap-16 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
        <section>
          <div className="mb-10 inline-flex items-center gap-2.5 rounded-full border border-emerald-300/15 bg-emerald-300/[0.06] px-4 py-2 text-sm text-emerald-200">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-300 opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-300" />
            </span>
            Application en cours dans Docker
          </div>

          <p className="mb-5 text-sm font-semibold uppercase tracking-[0.24em] text-cyan-200/80">
            Votre espace de développement
          </p>
          <h1 className="max-w-3xl text-5xl font-semibold leading-[1.08] tracking-[-0.055em] text-white sm:text-6xl lg:text-7xl">
            Mon premier projet <span className="text-cyan-200">Next.js</span>
          </h1>
          <p className="mt-7 max-w-2xl text-lg leading-8 text-slate-300 sm:text-xl">
            Next.js est un framework React pour créer des applications web rapides,
            complètes et prêtes pour la production. Ici, tout commence dans un
            environnement Docker isolé et facile à faire évoluer.
          </p>

          <div className="mt-10 flex flex-wrap gap-3">
            {technologies.map((technology) => (
              <span
                key={technology}
                className="rounded-lg border border-white/10 bg-white/[0.04] px-4 py-2 text-sm font-medium text-slate-200 shadow-sm shadow-black/10"
              >
                {technology}
              </span>
            ))}
          </div>

          <a
            className="mt-12 inline-flex items-center gap-2 text-sm font-medium text-cyan-200 transition-colors hover:text-white"
            href="https://nextjs.org/docs"
            target="_blank"
            rel="noreferrer"
          >
            Explorer la documentation Next.js
            <span aria-hidden="true">↗</span>
          </a>
        </section>

        <aside className="rounded-3xl border border-white/10 bg-slate-900/70 p-6 shadow-2xl shadow-black/20 backdrop-blur-xl sm:p-8">
          <div className="flex items-center justify-between border-b border-white/10 pb-5">
            <div>
              <p className="text-sm font-medium text-slate-400">Environnement</p>
              <p className="mt-1 text-lg font-semibold text-white">Prêt à développer</p>
            </div>
            <div className="flex gap-1.5" aria-label="Application opérationnelle">
              <span className="h-2.5 w-2.5 rounded-full bg-rose-300/80" />
              <span className="h-2.5 w-2.5 rounded-full bg-amber-200/80" />
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-300" />
            </div>
          </div>

          <dl className="divide-y divide-white/[0.07]">
            <div className="flex items-center justify-between gap-4 py-5">
              <dt className="text-sm text-slate-400">Next.js</dt>
              <dd className="rounded-md bg-white/[0.06] px-2.5 py-1 font-mono text-sm text-cyan-100">
                v{packageJson.dependencies.next}
              </dd>
            </div>
            <div className="flex items-center justify-between gap-4 py-5">
              <dt className="text-sm text-slate-400">Mode</dt>
              <dd className="font-mono text-sm text-slate-200">Développement</dd>
            </div>
            <div className="flex items-center justify-between gap-4 py-5">
              <dt className="text-sm text-slate-400">Exécution</dt>
              <dd className="font-mono text-sm text-slate-200">Docker · Node.js LTS</dd>
            </div>
            <div className="flex items-center justify-between gap-4 pt-5">
              <dt className="text-sm text-slate-400">Serveur</dt>
              <dd className="font-mono text-sm text-emerald-200">0.0.0.0:3000</dd>
            </div>
          </dl>

          <div className="mt-8 rounded-2xl border border-cyan-200/10 bg-cyan-200/[0.05] p-4">
            <p className="font-mono text-xs leading-6 text-slate-300">
              <span className="text-emerald-200">$</span> modifiez <span className="text-cyan-100">app/page.tsx</span>
              <br />
              <span className="text-emerald-200">$</span> enregistrez, le navigateur se met à jour
            </p>
          </div>
        </aside>
      </div>
    </main>
  );
}
