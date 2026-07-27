"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { profile } from "@/data/portfolio";

const links = [
  { href: "/#about", label: "Profil" },
  { href: "/#experience", label: "Expérience" },
  { href: "/#projects", label: "Projets" },
  { href: "/#skills", label: "Compétences" },
  { href: "/#education", label: "Formation" },
  { href: "/#contact", label: "Contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled
          ? "border-b border-border bg-bg/85 backdrop-blur-md"
          : "border-b border-transparent"
      }`}
    >
      <nav className="container-x flex h-[70px] items-center justify-between">
        <Link href="/" className="group flex items-center gap-2.5" aria-label="Accueil">
          <span className="flex h-8 w-8 items-center justify-center rounded-md border border-gold-dim font-display text-sm font-bold text-gold">
            B
          </span>
          <span className="font-display text-base font-semibold tracking-tightest">
            Badre<span className="text-gold">.</span>
          </span>
        </Link>

        <ul className="hidden items-center gap-7 md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="font-mono text-[13px] text-muted transition-colors hover:text-ink"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <a
          href={profile.socials.email}
          className="hidden rounded-full border border-gold-dim bg-gold/10 px-4 py-1.5 font-mono text-[13px] text-gold transition-colors hover:bg-gold hover:text-bg md:inline-flex"
        >
          Me contacter
        </a>

        <button
          onClick={() => setOpen((v) => !v)}
          className="flex h-9 w-9 items-center justify-center rounded-md border border-border text-ink md:hidden"
          aria-label="Menu"
          aria-expanded={open}
        >
          <div className="space-y-1.5">
            <span
              className={`block h-0.5 w-5 bg-ink transition-transform ${
                open ? "translate-y-2 rotate-45" : ""
              }`}
            />
            <span className={`block h-0.5 w-5 bg-ink transition-opacity ${open ? "opacity-0" : ""}`} />
            <span
              className={`block h-0.5 w-5 bg-ink transition-transform ${
                open ? "-translate-y-2 -rotate-45" : ""
              }`}
            />
          </div>
        </button>
      </nav>

      {open && (
        <div className="border-t border-border bg-bg md:hidden">
          <ul className="container-x flex flex-col py-4">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="block py-3 font-mono text-sm text-muted transition-colors hover:text-gold"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}
