import { MapPin } from "lucide-react";
import { Reveal } from "./Reveal";
import cliffs from "@/assets/cliffs.jpg";

const places = [
  { name: "Cueva de Nerja", dist: "500 m" },
  { name: "Playa de Maro", dist: "1 km" },
  { name: "Nerja", dist: "3 km" },
  { name: "Aeropuerto de Málaga", dist: "72 km" },
];

export function Surroundings() {
  return (
    <section id="entorno" className="relative bg-white py-28 md:py-40">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-2 lg:gap-24">
          <div>
            <Reveal>
              <p className="mb-6 text-[11px] uppercase tracking-[0.4em] text-[color:var(--sea)]">
                El entorno
              </p>
            </Reveal>
            <Reveal delay={0.1}>
              <h2 className="font-display text-5xl leading-[1.05] md:text-6xl">
                Naturaleza y <span className="italic font-serif">pueblo blanco</span>.
              </h2>
            </Reveal>
            <Reveal delay={0.2}>
              <p className="mt-8 text-lg leading-relaxed text-[color:var(--ink-soft)]">
                Maro es un pueblo diminuto y encalado, colgado entre acantilados
                y calas de agua transparente. A un paso de la Cueva de Nerja y
                de los senderos naturales que serpentean por la costa.
              </p>
            </Reveal>

            <Reveal delay={0.3}>
              <div className="mt-12 grid grid-cols-2 gap-4">
                {places.map((p) => (
                  <div
                    key={p.name}
                    className="hover-lift rounded-xl border border-[color:var(--border)] bg-white p-6"
                  >
                    <MapPin size={18} className="text-[color:var(--olive)]" strokeWidth={1.5} />
                    <p className="mt-4 font-display text-2xl">{p.dist}</p>
                    <p className="mt-1 text-xs uppercase tracking-[0.22em] text-[color:var(--ink-soft)]">
                      {p.name}
                    </p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.15} className="zoom-slow relative aspect-[4/5] overflow-hidden rounded-2xl soft-shadow lg:aspect-auto">
            <img
              src={cliffs}
              alt="Acantilados y calas de Maro"
              loading="lazy"
              className="h-full w-full object-cover"
            />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
