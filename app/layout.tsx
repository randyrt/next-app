import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Mon premier projet Next.js",
  description: "Une application Next.js moderne, exécutée dans Docker.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="fr" className="h-full antialiased">
      <body className="min-h-full">{children}</body>
    </html>
  );
}
