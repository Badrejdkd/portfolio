import { about, profile, education, experiences, certifications } from "@/data/portfolio";
import SectionHeader from "./SectionHeader";
import Reveal from "./Reveal";
import { MapPinIcon, AwardIcon, MailIcon, PhoneIcon, FileTextIcon, UserIcon } from "./icons";

const leftInfo = [
  { icon: MapPinIcon, label: "Localisation", value: profile.location },
  { icon: UserIcon, label: "Disponibilité", value: profile.status },
  { icon: MailIcon, label: "Email", value: profile.email },
  { icon: PhoneIcon, label: "Téléphone", value: profile.phone },
];

const rightInfo = [
  { icon: FileTextIcon, label: "Diplôme", value: education[0]?.degree ?? "" },
  { icon: AwardIcon, label: "Expérience", value: `${experiences.length} missions en entreprise` },
  { icon: AwardIcon, label: "Certifications", value: `${certifications.length} certifications obtenues` },
  { icon: UserIcon, label: "Langues", value: about.languages.map((l) => l.name).join(", ") },
];

export default function About() {
  return (
    <section id="about" className="scroll-mt-8 py-20 md:py-28">
      <div className="container-x">
        <SectionHeader
          index="01"
          eyebrow="Profil"
          title="À propos de moi"
          description={profile.tagline}
        />

        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <Reveal>
            <div className="space-y-5">
              {about.paragraphs.map((p, i) => (
                <p key={i} className="text-[15px] leading-relaxed text-muted">
                  {p}
                </p>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap gap-2">
              {about.interests.map((i) => (
                <span key={i} className="chip">
                  {i}
                </span>
              ))}
            </div>
          </Reveal>

          <Reveal delay={100}>
            <div className="grid gap-x-8 gap-y-4 sm:grid-cols-2">
              {[...leftInfo, ...rightInfo].map((item) => (
                <div
                  key={item.label}
                  className="flex items-start gap-3 rounded-lg border border-border-soft bg-surface p-4"
                >
                  <span className="flex h-9 w-9 flex-none items-center justify-center rounded-full bg-primary-soft text-gold">
                    <item.icon className="h-4 w-4" />
                  </span>
                  <div className="min-w-0">
                    <p className="font-mono text-[11px] uppercase tracking-wider text-muted">
                      {item.label}
                    </p>
                    <p className="mt-0.5 truncate text-sm font-medium text-ink">{item.value}</p>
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
