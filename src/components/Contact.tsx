import { MapPin, Phone, Clock } from "lucide-react";
import { Reveal } from "./Reveal";

export function Contact() {
  return (
    <section id="contacto" className="relative bg-[color:var(--sand-light)] py-28 md:py-40">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-2 lg:gap-24">
          <div>
            <Reveal>
              <p className="mb-6 text-[11px] uppercase tracking-[0.4em] text-[color:var(--sea)]">
                Contacto
              </p>
            </Reveal>
            <Reveal delay={0.1}>
              <h2 className="font-display text-5xl leading-[1.05] md:text-6xl">
                Nos encontrarás <span className="italic font-serif">aquí</span>.
              </h2>
            </Reveal>

            <Reveal delay={0.2}>
              <div className="mt-12 space-y-8">
                <div className="flex items-start gap-5">
                  <div className="mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-[color:var(--sea)]">
                    <MapPin size={16} strokeWidth={1.6} />
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-[0.22em] text-[color:var(--ink-soft)]">Dirección</p>
                    <p className="mt-2 font-serif text-xl text-[color:var(--ink)]">
                      C/ Real, 2 · 29787 Maro · Málaga
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-5">
                  <div className="mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-[color:var(--sea)]">
                    <Phone size={16} strokeWidth={1.6} />
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-[0.22em] text-[color:var(--ink-soft)]">Teléfono</p>
                    <a
                      href="tel:+34672678018"
                      className="mt-2 block font-serif text-xl text-[color:var(--ink)] transition-colors hover:text-[color:var(--sea)]"
                    >
                      +34 672 67 80 18
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-5">
                  <div className="mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-[color:var(--sea)]">
                    <Clock size={16} strokeWidth={1.6} />
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-[0.22em] text-[color:var(--ink-soft)]">Horario</p>
                    <p className="mt-2 font-serif text-xl text-[color:var(--ink)]">
                      11:00 — 00:00 · Todos los días
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.2} className="overflow-hidden rounded-2xl soft-shadow">
            <iframe
              title="Ubicación Balcón de Maro"
              src="https://www.google.com/maps?q=Calle+Real+2+Maro+Málaga&output=embed"
              className="h-[520px] w-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
