import { certifications } from "@/data/portfolio";
import SectionHeader from "./SectionHeader";
import Reveal from "./Reveal";
import { AwardIcon } from "./icons";

export default function Certifications() {
  return (
    <section id="certifications" className="scroll-mt-8 border-t border-border py-20 md:py-28">
      <div className="container-x">
        <SectionHeader
          index="05"
          eyebrow="Background"
          title="Certifications"
          description="Mes certifications obtenues en science des données, développement et outils associés."
        />

        <div className="grid gap-4 sm:grid-cols-2">
          {certifications.map((c, i) => (
            <Reveal key={c} delay={(i % 2) * 80}>
              <div className="card flex items-start gap-4 p-5">
                <span className="flex h-10 w-10 flex-none items-center justify-center rounded-full bg-primary-soft text-gold">
                  <AwardIcon className="h-5 w-5" />
                </span>
                <p className="text-sm leading-relaxed text-ink">{c}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
