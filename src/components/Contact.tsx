"use client";

import { useState } from "react";
import { profile } from "@/data/portfolio";
import SectionHeader from "./SectionHeader";
import Reveal from "./Reveal";
import { MapPinIcon, PhoneIcon, MailIcon, ArrowIcon } from "./icons";

const infoBoxes = [
  { icon: MapPinIcon, label: "Adresse", value: profile.location },
  { icon: PhoneIcon, label: "Téléphone", value: profile.phone },
  { icon: MailIcon, label: "Email", value: profile.email },
];

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const body = `De : ${form.name} (${form.email})%0D%0A%0D%0A${form.message}`;
    const subject = form.subject || `Contact depuis le portfolio — ${form.name}`;
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(
      subject
    )}&body=${body}`;
  };

  return (
    <section id="contact" className="scroll-mt-8 border-t border-border py-20 md:py-28">
      <div className="container-x">
        <SectionHeader
          index="06"
          eyebrow="Disponible"
          title="Contact"
          description="Connectons-nous ! Envoyez-moi un message pour toute opportunité, mission ou collaboration."
        />

        <div className="grid gap-6 sm:grid-cols-3">
          {infoBoxes.map((box, i) => (
            <Reveal key={box.label} delay={i * 80}>
              <div className="card flex h-full flex-col items-center gap-3 p-6 text-center">
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-primary-soft text-gold">
                  <box.icon className="h-5 w-5" />
                </span>
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-muted">
                    {box.label}
                  </p>
                  <p className="mt-1 text-sm font-medium text-ink">{box.value}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={200}>
          <form onSubmit={handleSubmit} className="card mt-8 p-6 md:p-8">
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-xs font-medium text-muted">Nom</label>
                <input
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full rounded-lg border border-border bg-surface-2 px-4 py-2.5 text-sm text-ink outline-none transition-colors focus:border-gold"
                  placeholder="Votre nom"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-medium text-muted">Email</label>
                <input
                  required
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="w-full rounded-lg border border-border bg-surface-2 px-4 py-2.5 text-sm text-ink outline-none transition-colors focus:border-gold"
                  placeholder="vous@exemple.com"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="mb-1.5 block text-xs font-medium text-muted">Sujet</label>
                <input
                  value={form.subject}
                  onChange={(e) => setForm({ ...form, subject: e.target.value })}
                  className="w-full rounded-lg border border-border bg-surface-2 px-4 py-2.5 text-sm text-ink outline-none transition-colors focus:border-gold"
                  placeholder="Sujet de votre message"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="mb-1.5 block text-xs font-medium text-muted">Message</label>
                <textarea
                  required
                  rows={5}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className="w-full resize-none rounded-lg border border-border bg-surface-2 px-4 py-2.5 text-sm text-ink outline-none transition-colors focus:border-gold"
                  placeholder="Votre message..."
                />
              </div>
            </div>

            <button
              type="submit"
              className="group mt-6 inline-flex items-center gap-2 rounded-full bg-gold px-6 py-3 font-mono text-sm font-medium text-white transition-transform hover:-translate-y-0.5"
            >
              Envoyer le message
              <ArrowIcon className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </button>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
