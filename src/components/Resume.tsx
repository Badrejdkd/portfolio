import { education, experiences } from "@/data/portfolio";
import SectionHeader from "./SectionHeader";
import Reveal from "./Reveal";

export default function Resume() {
  return (
    <section id="resume" className="scroll-mt-8 border-t border-border py-20 md:py-28">
      <div className="container-x">
        <SectionHeader
          index="03"
          eyebrow="Parcours"
          title="Résumé"
          description="Mon parcours académique et mes premières expériences professionnelles."
        />

        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Education */}
          <Reveal>
            <h3 className="mb-8 font-display text-lg font-semibold text-ink">Formation</h3>
            <div>
              {education.map((e) => (
                <div key={e.school} className="timeline-item">
                  <span className="timeline-dot" />
                  <p className="font-mono text-xs text-gold">{e.period}</p>
                  <h4 className="mt-1.5 font-display font-semibold text-ink">{e.degree}</h4>
                  <p className="mt-0.5 text-sm italic text-muted">{e.school}</p>
                  {e.detail && <p className="mt-2 text-sm leading-relaxed text-muted">{e.detail}</p>}
                </div>
              ))}
            </div>
          </Reveal>

          {/* Experience */}
          <Reveal delay={100}>
            <h3 className="mb-8 font-display text-lg font-semibold text-ink">
              Expérience professionnelle
            </h3>
            <div>
              {experiences.map((exp) => (
                <div key={exp.company} className="timeline-item">
                  <span className="timeline-dot" />
                  <p className="font-mono text-xs text-gold">{exp.period}</p>
                  <h4 className="mt-1.5 font-display font-semibold text-ink">{exp.role}</h4>
                  <p className="mt-0.5 text-sm italic text-muted">
                    {exp.company}
                    {exp.location ? ` — ${exp.location}` : ""}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{exp.summary}</p>
                  <ul className="mt-3 space-y-2">
                    {exp.bullets.map((b, j) => (
                      <li key={j} className="flex gap-2.5 text-sm leading-relaxed text-muted">
                        <span className="mt-2 h-1 w-1 flex-shrink-0 rounded-full bg-gold" />
                        {b}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {exp.stack.map((s) => (
                      <span key={s} className="chip">
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
