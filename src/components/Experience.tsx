import Image from "next/image";
import { experiences } from "@/data/portfolio";
import SectionHeader from "./SectionHeader";
import Reveal from "./Reveal";

export default function Experience() {
  return (
    <section id="experience" className="scroll-mt-24 border-t border-border py-20 md:py-28">
      <div className="container-x">
        <SectionHeader
          index="02"
          eyebrow="Parcours"
          title="Expérience"
          description="Des missions concrètes au croisement de la data science, de l'IA et du décisionnel."
        />

        <div className="space-y-6">
          {experiences.map((exp, i) => (
            <Reveal key={exp.company} delay={i * 80}>
              <article className="card grid gap-6 p-6 md:grid-cols-[220px_1fr] md:p-8">
                <div className="flex flex-col gap-4">
                  <div className="flex h-20 w-full items-center justify-center overflow-hidden rounded-lg border border-border bg-surface-2">
                    <Image
                      src={exp.logo}
                      alt={exp.company}
                      width={320}
                      height={160}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="font-mono text-xs text-muted">
                    <p className="text-gold">{exp.period}</p>
                    {exp.location && <p className="mt-1">{exp.location}</p>}
                  </div>
                </div>

                <div>
                  <h3 className="font-display text-xl font-semibold text-ink">
                    {exp.role}
                  </h3>
                  <p className="mt-1 font-mono text-sm text-gold">{exp.company}</p>
                  <p className="mt-3 text-muted">{exp.summary}</p>

                  <ul className="mt-5 space-y-2.5">
                    {exp.bullets.map((b, j) => (
                      <li key={j} className="flex gap-3 text-sm leading-relaxed text-muted">
                        <span className="mt-2 h-1 w-1 flex-shrink-0 rounded-full bg-gold" />
                        {b}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {exp.stack.map((s) => (
                      <span key={s} className="chip">
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
