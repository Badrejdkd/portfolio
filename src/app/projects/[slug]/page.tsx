import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { projects, profile } from "@/data/portfolio";
import Sidebar from "@/components/Sidebar";
import Footer from "@/components/Footer";
import Reveal from "@/components/Reveal";
import ProjectCarousel from "@/components/ProjectCarousel";
import {
  GithubIcon,
  ArrowUpRightIcon,
  ArrowIcon,
  CheckIcon,
  UserIcon,
  CalendarIcon,
  ClockIcon,
  GridIcon,
} from "@/components/icons";

type Props = { params: { slug: string } };

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: Props): Metadata {
  const project = projects.find((p) => p.slug === params.slug);
  if (!project) return {};
  return {
    title: `${project.title} — ${profile.name}`,
    description: project.description,
    openGraph: {
      title: `${project.title} — ${profile.name}`,
      description: project.description,
      type: "article",
    },
  };
}

export default function ProjectPage({ params }: Props) {
  const index = projects.findIndex((p) => p.slug === params.slug);
  if (index === -1) notFound();

  const project = projects[index];
  const prev = projects[(index - 1 + projects.length) % projects.length];
  const next = projects[(index + 1) % projects.length];
  const meta = [
    project.role && { icon: UserIcon, label: "Rôle", value: project.role },
    project.year && { icon: CalendarIcon, label: "Année", value: project.year },
    project.duration && { icon: ClockIcon, label: "Durée", value: project.duration },
  ].filter(Boolean) as { icon: typeof UserIcon; label: string; value: string }[];

  return (
    <>
      <Sidebar />
      <main className="pt-16 lg:pl-[300px] lg:pt-0">
        {/* Header */}
        <section className="relative overflow-hidden border-b border-border">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 opacity-[0.5]"
            style={{
              backgroundImage: "radial-gradient(circle, #d7ddea 1.5px, transparent 1.5px)",
              backgroundSize: "34px 34px",
              maskImage: "radial-gradient(ellipse 80% 60% at 50% 0%, black 30%, transparent 100%)",
              WebkitMaskImage: "radial-gradient(ellipse 80% 60% at 50% 0%, black 30%, transparent 100%)",
            }}
          />
          <div className="container-x relative py-14 md:py-20">
            <Reveal>
              <Link
                href="/#projects"
                className="link-underline font-mono text-xs text-muted hover:text-gold"
              >
                <ArrowIcon className="h-3.5 w-3.5 rotate-180" />
                Retour aux projets
              </Link>
            </Reveal>

            <Reveal delay={60}>
              <p className="eyebrow mb-4 mt-8">// {project.category}</p>
              <h1 className="font-display text-4xl font-bold leading-[1.05] tracking-tightest text-ink sm:text-5xl md:text-6xl">
                {project.title}
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted md:text-lg">
                {project.description}
              </p>
            </Reveal>

            {(project.links?.github || project.links?.demo) && (
              <Reveal delay={100}>
                <div className="mt-8 flex flex-wrap items-center gap-4">
                  {project.links?.github && (
                    <a
                      href={project.links.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-gold px-6 py-3 font-mono text-sm font-medium text-white transition-transform hover:-translate-y-0.5"
                    >
                      <GithubIcon className="h-4 w-4" />
                      Voir le code
                    </a>
                  )}
                  {project.links?.demo && (
                    <a
                      href={project.links.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-border px-6 py-3 font-mono text-sm text-ink transition-colors hover:border-gold-dim hover:text-gold"
                    >
                      <ArrowUpRightIcon className="h-4 w-4" />
                      Démo
                    </a>
                  )}
                </div>
              </Reveal>
            )}
          </div>
        </section>

        {/* Carousel + project info */}
        <section className="py-10 md:py-14">
          <div className="container-x grid gap-8 lg:grid-cols-[1fr_340px] lg:items-start">
            {/* Carousel */}
            <Reveal>
              <ProjectCarousel
                slides={[
                  { src: project.image, caption: project.title },
                  ...(project.gallery ?? []),
                ]}
              />
            </Reveal>

            {/* Info column */}
            <Reveal delay={60} as="aside">
              <div className="space-y-6 lg:sticky lg:top-24">
                <div className="rounded-xl border border-border bg-surface p-6">
                  <h3 className="font-mono text-xs uppercase tracking-wider text-muted">
                    Informations du projet
                  </h3>
                  <dl className="mt-4 space-y-4">
                    <div className="flex items-start gap-3">
                      <GridIcon className="mt-0.5 h-4 w-4 flex-none text-gold" />
                      <div>
                        <dt className="font-mono text-[11px] uppercase tracking-wider text-muted">
                          Catégorie
                        </dt>
                        <dd className="mt-0.5 text-sm text-ink">{project.category}</dd>
                      </div>
                    </div>
                    {meta.map((m) => (
                      <div key={m.label} className="flex items-start gap-3">
                        <m.icon className="mt-0.5 h-4 w-4 flex-none text-gold" />
                        <div>
                          <dt className="font-mono text-[11px] uppercase tracking-wider text-muted">
                            {m.label}
                          </dt>
                          <dd className="mt-0.5 text-sm text-ink">{m.value}</dd>
                        </div>
                      </div>
                    ))}
                  </dl>
                </div>

                <div className="rounded-xl border border-border bg-surface p-6">
                  <h3 className="font-mono text-xs uppercase tracking-wider text-muted">
                    Stack technique
                  </h3>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {project.tags.map((t) => (
                      <span key={t} className="chip">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* Description */}
        <section className="border-t border-border py-16 md:py-24">
          <div className="container-x grid gap-12 lg:grid-cols-[1fr_340px]">
            <div className="min-w-0">
              <Reveal>
                <h2 className="font-display text-xl font-semibold text-ink">
                  Description du projet
                </h2>
                <div className="mt-5 space-y-4">
                  {(project.longDescription ?? [project.description]).map((p, i) => (
                    <p key={i} className="text-[15px] leading-relaxed text-muted">
                      {p}
                    </p>
                  ))}
                </div>
              </Reveal>

              {project.highlights && project.highlights.length > 0 && (
                <Reveal delay={80}>
                  <h2 className="mt-10 font-display text-xl font-semibold text-ink">
                    Points clés
                  </h2>
                  <ul className="mt-5 space-y-3">
                    {project.highlights.map((h) => (
                      <li key={h} className="flex items-start gap-3">
                        <span className="mt-0.5 flex h-5 w-5 flex-none items-center justify-center rounded-full bg-gold/10 text-gold">
                          <CheckIcon className="h-3.5 w-3.5" />
                        </span>
                        <span className="text-[15px] leading-relaxed text-muted">{h}</span>
                      </li>
                    ))}
                  </ul>
                </Reveal>
              )}
            </div>
          </div>
        </section>

        {/* Gallery thumbnails */}
        {project.gallery && project.gallery.length > 0 && (
          <section className="border-t border-border py-16 md:py-24">
            <div className="container-x">
              <Reveal>
                <h2 className="font-display text-xl font-semibold text-ink">
                  Aperçu de l&apos;interface
                </h2>
                <p className="mt-2 max-w-2xl text-sm text-muted">
                  Quelques captures d&apos;écran réelles de l&apos;application.
                </p>
              </Reveal>
              <div className="mt-8 grid gap-6 sm:grid-cols-2">
                {project.gallery.map((g, i) => (
                  <Reveal key={g.src} delay={(i % 2) * 80}>
                    <figure className="card overflow-hidden">
                      <div className="flex aspect-[16/9] w-full items-center justify-center overflow-hidden bg-surface-2">
                        <Image
                          src={g.src}
                          alt={g.caption}
                          width={1200}
                          height={720}
                          className="h-full w-full object-contain transition-transform duration-500 hover:scale-[1.03]"
                        />
                      </div>
                      <figcaption className="border-t border-border-soft px-4 py-3 text-xs text-muted">
                        {g.caption}
                      </figcaption>
                    </figure>
                  </Reveal>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Prev / next navigation */}
        <section className="border-t border-border py-10">
          <div className="container-x grid gap-4 sm:grid-cols-2">
            <Link
              href={`/projects/${prev.slug}`}
              className="card group flex items-center gap-4 p-5"
            >
              <ArrowIcon className="h-4 w-4 flex-none rotate-180 text-muted transition-colors group-hover:text-gold" />
              <div className="min-w-0">
                <p className="font-mono text-[11px] uppercase tracking-wider text-muted">
                  Projet précédent
                </p>
                <p className="mt-1 truncate text-sm text-ink">{prev.title}</p>
              </div>
            </Link>
            <Link
              href={`/projects/${next.slug}`}
              className="card group flex items-center justify-end gap-4 p-5 text-right"
            >
              <div className="min-w-0">
                <p className="font-mono text-[11px] uppercase tracking-wider text-muted">
                  Projet suivant
                </p>
                <p className="mt-1 truncate text-sm text-ink">{next.title}</p>
              </div>
              <ArrowIcon className="h-4 w-4 flex-none text-muted transition-colors group-hover:text-gold" />
            </Link>
          </div>
        </section>
        <Footer />
      </main>
    </>
  );
}
