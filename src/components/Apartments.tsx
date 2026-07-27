import { Wifi, Home, Eye, Building2, Users } from "lucide-react";
import { Reveal } from "./Reveal";
import { MagneticButton } from "./MagneticButton";
import apts from "@/assets/apartments.jpg";

const perks = [
  { icon: Wifi, label: "Wifi gratis" },
  { icon: Home, label: "Terraza propia" },
  { icon: Eye, label: "Vistas al mar" },
  { icon: Building2, label: "Balcones amplios" },
  { icon: Users, label: "Familiar" },
];

export function Apartments() {
  return (
    <section id="alojamiento" className="relative overflow-hidden bg-[color:var(--sand-light)] py-28 md:py-40">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-16 px-6 lg:grid-cols-2 lg:items-center lg:gap-24 lg:px-10">
        <Reveal className="zoom-slow order-2 aspect-[5/4] overflow-hidden rounded-2xl soft-shadow lg:order-1">
          <img
            src={apts}
            alt="Apartamentos Balcón de Maro"
            loading="lazy"
            className="h-full w-full object-cover"
          />
        </Reveal>

        <div className="order-1 lg:order-2">
          <Reveal>
            <p className="mb-6 text-[11px] uppercase tracking-[0.4em] text-[color:var(--sea)]">
              Alojamiento
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="font-display text-5xl leading-[1.05] md:text-6xl">
              Apartamentos <span className="italic font-serif">Balcón de Maro</span>.
            </h2>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="mt-8 text-lg leading-relaxed text-[color:var(--ink-soft)]">
              Nuestro restaurante forma parte de un pequeño complejo familiar de
              apartamentos con terraza. Un rincón para desconectar, con la playa
              y la Cueva de Nerja a un paseo.
            </p>
          </Reveal>

          <Reveal delay={0.3}>
            <ul className="mt-10 flex flex-wrap gap-3">
              {perks.map((p) => (
                <li
                  key={p.label}
                  className="flex items-center gap-2 rounded-full border border-[color:var(--border)] bg-white px-4 py-2 text-sm text-[color:var(--ink-soft)]"
                >
                  <p.icon size={14} className="text-[color:var(--sea)]" strokeWidth={1.6} />
                  {p.label}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.4}>
            <div className="mt-12">
              <MagneticButton href="#contacto" size="lg">
                Descubrir alojamiento
              </MagneticButton>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
