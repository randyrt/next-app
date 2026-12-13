export const metadata = {
  title: "À propos | Mon application",
  description: "En savoir plus sur cette application.",
};

export default function AboutPage() {
  return (
    <main className="page-shell">
      <section className="content-card" aria-labelledby="about-title">
        <p className="eyebrow">À propos</p>
        <h1 id="about-title">Un projet Next.js, pensé pour évoluer</h1>
        <p className="hero-copy">
          Cette application utilise l’App Router de Next.js et TypeScript. Elle
          est configurée pour fonctionner avec MariaDB dans Docker.
        </p>
        <p>
          La navigation entre l’accueil et cette page est disponible dans le
          menu en haut de l’écran.
        </p>
      </section>
    </main>
  );
}
