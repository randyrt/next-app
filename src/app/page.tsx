import Link from "next/link";

export const metadata = {
  title: "Accueil | Mon application",
  description: "Bienvenue sur mon application.",
};

export default function HomePage() {
  return (
    <main className="page-shell">
      <section className="hero" aria-labelledby="home-title">
        <p className="eyebrow">Bienvenue</p>
        <h1 id="home-title">Bienvenue sur mon application</h1>
        <p className="hero-copy">
          Un espace simple pour découvrir le projet et les outils qui le font
          fonctionner.
        </p>
        <Link className="button" href="/about">
          À propos du projet <span aria-hidden="true">→</span>
        </Link>
      </section>
    </main>
  );
}
