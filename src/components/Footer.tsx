import { profile } from "@/data/portfolio";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-border py-8">
      <div className="container-x flex flex-col items-center justify-between gap-4 sm:flex-row">
        <p className="font-mono text-xs text-muted">
          © {year} {profile.name}. Conçu & développé avec Next.js.
        </p>
        <a
          href="/#top"
          className="font-mono text-xs text-muted transition-colors hover:text-gold"
        >
          Retour en haut ↑
        </a>
      </div>
    </footer>
  );
}
