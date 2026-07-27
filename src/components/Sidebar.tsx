"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { profile } from "@/data/portfolio";
import {
  GithubIcon,
  LinkedinIcon,
  MailIcon,
  HomeIcon,
  UserIcon,
  GridIcon,
  FileTextIcon,
  AwardIcon,
  PhoneIcon,
  MenuIcon,
  CloseIcon,
} from "./icons";

const links = [
  { href: "/#top", label: "Accueil", icon: HomeIcon },
  { href: "/#about", label: "À propos", icon: UserIcon },
  { href: "/#skills", label: "Compétences", icon: GridIcon },
  { href: "/#resume", label: "Résumé", icon: FileTextIcon },
  { href: "/#projects", label: "Projets", icon: GridIcon },
  { href: "/#certifications", label: "Certifications", icon: AwardIcon },
  { href: "/#contact", label: "Contact", icon: PhoneIcon },
];

export default function Sidebar() {
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* Mobile top bar */}
      <div className="fixed inset-x-0 top-0 z-40 flex h-16 items-center justify-between border-b border-border bg-surface/95 px-5 backdrop-blur lg:hidden">
        <Link href="/" className="flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-full border border-gold-dim font-display text-sm font-bold text-gold">
            {profile.name.charAt(0)}
          </span>
          <span className="font-display text-sm font-semibold text-ink">{profile.name}</span>
        </Link>
        <button
          onClick={() => setOpen((v) => !v)}
          className="flex h-9 w-9 items-center justify-center rounded-md border border-border text-ink"
          aria-label="Menu"
          aria-expanded={open}
        >
          {open ? <CloseIcon className="h-4 w-4" /> : <MenuIcon className="h-4 w-4" />}
        </button>
      </div>

      {/* Overlay for mobile */}
      {open && (
        <button
          aria-hidden
          onClick={() => setOpen(false)}
          className="fixed inset-0 z-30 bg-ink/30 backdrop-blur-sm lg:hidden"
        />
      )}

      {/* Sidebar */}
      <aside
        id="hero"
        className={`fixed inset-y-0 left-0 z-40 flex w-[280px] flex-col overflow-y-auto border-r border-border bg-surface px-7 py-10 transition-transform duration-300 lg:w-[300px] lg:translate-x-0 ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex flex-col items-center text-center">
          <div className="h-28 w-28 overflow-hidden rounded-full border-4 border-primary-soft">
            <Image
              src={profile.photo}
              alt={profile.name}
              width={220}
              height={220}
              priority
              className="h-full w-full object-cover"
            />
          </div>

          <h1 className="mt-5 font-display text-xl font-bold text-ink">{profile.name}</h1>
          <p className="mt-1 text-sm text-muted">{profile.role}</p>

          <div className="mt-5 flex items-center gap-3">
            <a
              href={profile.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-border text-muted transition-colors hover:border-gold hover:text-gold"
            >
              <GithubIcon className="h-4 w-4" />
            </a>
            <a
              href={profile.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-border text-muted transition-colors hover:border-gold hover:text-gold"
            >
              <LinkedinIcon className="h-4 w-4" />
            </a>
            <a
              href={profile.socials.email}
              aria-label="Email"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-border text-muted transition-colors hover:border-gold hover:text-gold"
            >
              <MailIcon className="h-4 w-4" />
            </a>
          </div>
        </div>

        <nav className="mt-10 flex-1">
          <ul className="flex flex-col gap-1">
            {links.map((l) => (
              <li key={l.label}>
                <a href={l.href} onClick={() => setOpen(false)} className="side-link">
                  <l.icon className="h-4 w-4" />
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="mt-8 rounded-lg border border-border-soft bg-surface-2 px-4 py-3 text-center">
          <p className="font-mono text-[11px] uppercase tracking-wider text-muted">
            {profile.status}
          </p>
        </div>
      </aside>
    </>
  );
}
