import Image from "next/image";
import { education, certifications } from "@/data/portfolio";
import SectionHeader from "./SectionHeader";
import Reveal from "./Reveal";

export default function Education() {
  return (
    <section id="education" className="scroll-mt-24 border-t border-border py-20 md:py-28">
      <div className="container-x">
        <SectionHeader index="05" eyebrow="Background" title="Formation & Certifications" />

        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Education */}
          <Reveal>
            <h3 className="mb-6 font-mono text-xs uppercase tracking-[0.28em] text-gold">
              // formation
            </h3>
            <div className="space-y-6">
              {education.map((e) => (
                <div key={e.school} className="card flex gap-4 p-5">
                  {e.logo ? (
                    <div className="h-12 w-12 flex-shrink-0 overflow-hidden rounded-md border border-border bg-surface-2">
                      <Image
                        src={e.logo}
                        alt={e.school}
                        width={96}
                        height={96}
                        className="h-full w-full object-cover"
                      />
                    </div>
                  ) : (
                    <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-md border border-border bg-surface-2 font-mono text-xs text-muted">
                      EDU
                    </div>
                  )}
                  <div>
                    <p className="font-mono text-xs text-gold">{e.period}</p>
                    <h4 className="mt-1 font-display font-semibold text-ink">{e.degree}</h4>
                    <p className="mt-0.5 text-sm text-muted">{e.school}</p>
                    {e.detail && <p className="mt-2 text-sm text-muted">{e.detail}</p>}
                  </div>
                </div>
              ))}
            </div>
          </Reveal>

          {/* Certifications */}
          <Reveal delay={120}>
            <h3 className="mb-6 font-mono text-xs uppercase tracking-[0.28em] text-gold">
              // certifications
            </h3>
            <ul className="card divide-y divide-border-soft overflow-hidden">
              {certifications.map((c, i) => (
                <li key={i} className="flex items-center gap-4 px-5 py-4">
                  <span className="font-mono text-xs text-gold">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="text-sm leading-snug text-ink">{c}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
