"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { projects } from "@/data/portfolio";
import SectionHeader from "./SectionHeader";
import Reveal from "./Reveal";
import { ArrowIcon, ArrowUpRightIcon } from "./icons";

const FILTERS = ["Tous", "Data & IA", "Web & Full-Stack", "Mobile", "Desktop"] as const;
type Filter = (typeof FILTERS)[number];

function categoryOf(project: (typeof projects)[number]): Filter {
  const c = project.category.toLowerCase();
  if (c.includes("mobile")) return "Mobile";
  if (c.includes("desktop")) return "Desktop";
  if (
    c.includes("machine learning") ||
    c.includes("data science") ||
    c.includes("data engineering") ||
    c.includes("big data") ||
    c.includes("deep learning") ||
    c.includes("business intelligence")
  ) {
    return "Data & IA";
  }
  return "Web & Full-Stack";
}

function ProjectCard({ project }: { project: (typeof projects)[number] }) {
  return (
    <Link
      href={`/projects/${project.slug}`}
      className="card group flex h-full flex-col overflow-hidden transition-all duration-300 hover:-translate-y-1"
    >
      <div
        className={`relative overflow-hidden border-b border-border ${
          project.thumbnail
            ? "flex aspect-[3/2] items-center justify-center bg-surface-2 p-8"
            : ""
        }`}
      >
        {project.thumbnail ? (
          <div className="flex h-full w-full items-center justify-center rounded-xl bg-white p-6 shadow-[0_1px_2px_rgba(22,33,58,0.06)] transition-transform duration-500 group-hover:scale-[1.03]">
            <Image
              src={project.thumbnail}
              alt={project.title}
              width={400}
              height={400}
              className="max-h-full w-auto max-w-[85%] object-contain"
            />
          </div>
        ) : (
          <Image
            src={project.image}
            alt={project.title}
            width={1200}
            height={800}
            className="aspect-[3/2] w-full object-cover transition-transform duration-500 group-hover:scale-[1.05]"
          />
        )}
        <span className="absolute left-4 top-4 rounded-full border border-border bg-surface/90 px-3 py-1 font-mono text-[11px] text-gold backdrop-blur">
          {project.category}
        </span>
        <span className="absolute right-4 top-4 flex h-9 w-9 translate-y-1 items-center justify-center rounded-full border border-border bg-surface/90 text-ink opacity-0 backdrop-blur transition-all duration-300 group-hover:translate-y-0 group-hover:border-gold group-hover:bg-gold group-hover:text-white group-hover:opacity-100">
          <ArrowUpRightIcon className="h-4 w-4" />
        </span>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-display text-lg font-semibold text-ink transition-colors group-hover:text-gold">
          {project.title}
        </h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{project.description}</p>

        <div className="mt-4 flex flex-wrap gap-2">
          {project.tags.slice(0, 4).map((t) => (
            <span key={t} className="chip">
              {t}
            </span>
          ))}
        </div>

        <div className="mt-5 flex items-center gap-1.5 border-t border-border-soft pt-4 font-mono text-xs text-gold">
          Voir le projet
          <ArrowIcon className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
        </div>
      </div>
    </Link>
  );
}

export default function Projects() {
  const [filter, setFilter] = useState<Filter>("Tous");

  const filtered = useMemo(() => {
    if (filter === "Tous") return projects;
    return projects.filter((p) => categoryOf(p) === filter);
  }, [filter]);

  return (
    <section id="projects" className="scroll-mt-8 border-t border-border py-20 md:py-28">
      <div className="container-x">
        <SectionHeader
          index="04"
          eyebrow="Réalisations"
          title="Mes projets"
          description="Mes projets développés avec différentes technologies et approches, du machine learning au full-stack. Cliquez sur un projet pour en savoir plus."
        />

        <Reveal className="mb-10 flex flex-wrap gap-2.5">
          {FILTERS.map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`filter-btn ${filter === f ? "active" : ""}`}
            >
              {f}
            </button>
          ))}
        </Reveal>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((p, i) => (
            <Reveal key={p.slug} delay={(i % 3) * 80}>
              <ProjectCard project={p} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
