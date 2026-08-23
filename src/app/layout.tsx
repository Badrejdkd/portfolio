import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { profile } from "@/data/portfolio";

// Polices auto-hébergées (aucune dépendance réseau au build).
const display = localFont({
  src: "./fonts/SpaceGrotesk.woff2",
  variable: "--font-display",
  display: "swap",
  weight: "300 700",
});

const sans = localFont({
  src: "./fonts/Inter.woff2",
  variable: "--font-sans",
  display: "swap",
  weight: "100 900",
});

const mono = localFont({
  src: "./fonts/JetBrainsMono.woff2",
  variable: "--font-mono",
  display: "swap",
  weight: "100 800",
});

const siteUrl = "https://badre-elmouden.vercel.app";

export const metadata: Metadata = {
  title: `${profile.name} — ${profile.role}`,
  description: profile.tagline,
  keywords: [
    "Data Engineer",
    "AI Engineer",
    "Machine Learning",
    "LLM",
    "RAG",
    "Badre Elmouden",
    "Casablanca",
  ],
  authors: [{ name: profile.name }],
  metadataBase: new URL(siteUrl),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: `${profile.name} — ${profile.role}`,
    description: profile.tagline,
    type: "website",
    locale: "fr_FR",
    url: siteUrl,
    siteName: `${profile.name} — Portfolio`,
    images: [profile.photo],
  },
  twitter: {
    card: "summary",
    title: `${profile.name} — ${profile.role}`,
    description: profile.tagline,
    images: [profile.photo],
  },
  // Colle ici le code fourni par Google Search Console
  // (Paramètres > Vérification de la propriété > balise HTML) :
  // verification: { google: "TON_CODE_DE_VERIFICATION" },
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  jobTitle: profile.role,
  description: profile.tagline,
  url: siteUrl,
  image: `${siteUrl}${profile.photo}`,
  email: profile.email,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Casablanca",
    addressCountry: "MA",
  },
  sameAs: [profile.socials.github, profile.socials.linkedin],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr" className={`${display.variable} ${sans.variable} ${mono.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
