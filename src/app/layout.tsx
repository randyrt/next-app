import type { ReactNode } from "react";
import Link from "next/link";
import "./globals.css";

export const metadata = {
  title: "Mon application",
  description: "Une application web avec Next.js.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="fr">
      <body>
        <header className="site-header">
          <Link className="brand" href="/">
            Mon application
          </Link>
          <nav className="site-nav" aria-label="Navigation principale">
            <Link href="/">Accueil</Link>
            <Link href="/about">À propos</Link>
          </nav>
        </header>
        {children}
      </body>
    </html>
  );
}
