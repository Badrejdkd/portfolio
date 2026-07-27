import Image from "next/image";
import { profile } from "@/data/portfolio";
import Reveal from "./Reveal";
import TypewriterText from "./TypewriterText";
import { ArrowIcon } from "./icons";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-[calc(100vh-4rem)] items-center overflow-hidden lg:min-h-screen"
    >
      {/* Background image */}
      <div className="absolute inset-0">
        <Image
          src="/images/profile/hero-bg.jpg"
          alt=""
          fill
          priority
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-ink/90 via-ink/70 to-ink/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-ink/30" />
      </div>

      <div className="container-x relative py-24">
        <Reveal>
          <p className="eyebrow text-gold-dim">// Bienvenue sur mon portfolio</p>
        </Reveal>

        <Reveal delay={80}>
          <h1 className="mt-5 font-display text-4xl font-bold leading-[1.05] tracking-tightest text-white sm:text-6xl md:text-7xl">
            {profile.name}
          </h1>
        </Reveal>

        <Reveal delay={140}>
          <div className="mt-5 font-mono text-lg text-gold-dim sm:text-2xl">
            <TypewriterText text={profile.role} />
          </div>
        </Reveal>

        <Reveal delay={200}>
          <p className="mt-6 max-w-xl text-sm leading-relaxed text-white/70 sm:text-base">
            {profile.tagline}
          </p>
        </Reveal>

        <Reveal delay={260}>
          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-full bg-gold px-6 py-3 font-mono text-sm font-medium text-white transition-transform hover:-translate-y-0.5"
            >
              Voir mes projets
              <ArrowIcon className="h-4 w-4" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full border border-white/30 px-6 py-3 font-mono text-sm text-white transition-colors hover:border-white hover:bg-white/10"
            >
              Me contacter
            </a>
          </div>
        </Reveal>

        <Reveal delay={320}>
          <div className="mt-14 flex flex-wrap gap-8 sm:gap-12">
            {profile.stats.map((s) => (
              <div key={s.label}>
                <p className="font-display text-2xl font-bold text-white sm:text-3xl">
                  {s.value}
                </p>
                <p className="mt-1 max-w-[10rem] text-xs text-white/60">{s.label}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
