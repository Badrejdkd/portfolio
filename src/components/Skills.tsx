import { skills } from "@/data/portfolio";
import SectionHeader from "./SectionHeader";
import Reveal from "./Reveal";

export default function Skills() {
  return (
    <section id="skills" className="scroll-mt-8 border-t border-border py-20 md:py-28">
      <div className="container-x">
        <SectionHeader
          index="02"
          eyebrow="Stack"
          title="Compétences techniques"
          description="Un aperçu de mes compétences acquises à travers mes projets, mon stage et ma formation."
        />

        <div className="grid gap-6 lg:grid-cols-2">
          {skills.map((group, i) => (
            <Reveal key={group.title} delay={(i % 2) * 100}>
              <div className="card h-full p-6">
                <h3 className="font-display text-base font-semibold text-ink">{group.title}</h3>

                <div className="mt-5 space-y-4">
                  {group.items.map((skill) => (
                    <div key={skill.name}>
                      <div className="mb-1.5 flex items-center justify-between">
                        <span className="text-sm text-ink">{skill.name}</span>
                        <span className="font-mono text-xs text-muted">{skill.level}%</span>
                      </div>
                      <div className="progress-track">
                        <div
                          className="progress-fill"
                          style={{ width: `${skill.level}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
