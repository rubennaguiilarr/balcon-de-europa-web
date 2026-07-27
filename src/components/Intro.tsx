import { Reveal } from "./Reveal";
import introImg from "@/assets/intro.jpg";

const stats = [
  { value: "+800", label: "Reseñas felices" },
  { value: "★", label: "Ubicación privilegiada" },
  { value: "7/7", label: "Abierto todos los días" },
  { value: "10-20€", label: "Precio por persona" },
];

export function Intro() {
  return (
    <section id="nosotros" className="relative bg-white py-28 md:py-40">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-16 px-6 lg:grid-cols-2 lg:gap-24 lg:px-10">
        <Reveal className="zoom-slow relative aspect-[4/5] overflow-hidden rounded-2xl soft-shadow">
          <img
            src={introImg}
            alt="Mesa mediterránea del Balcón de Maro"
            width={1200}
            height={1400}
            loading="lazy"
            className="h-full w-full object-cover"
          />
        </Reveal>

        <div className="flex flex-col justify-center">
          <Reveal>
            <p className="mb-6 text-[11px] uppercase tracking-[0.4em] text-[color:var(--sea)]">
              Nuestra historia
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="font-display text-5xl leading-[1.05] md:text-6xl lg:text-7xl">
              Un rincón familiar, <span className="italic font-serif">frente al mar</span>.
            </h2>
          </Reveal>
          <Reveal delay={0.2}>
            <div className="mt-8 space-y-6 text-lg leading-relaxed text-[color:var(--ink-soft)]">
              <p>
                Somos un restaurante familiar en Maro, a un paso de la
                Cueva de Nerja, donde el Mediterráneo se abre en calas de
                turquesa y los acantilados se visten de blanco.
              </p>
              <p>
                Aquí se desayuna con calma, se comparten tapas al mediodía,
                se cena viendo caer el sol y se brinda por las noches de verano.
                Cocina sencilla, producto cercano y un balcón inolvidable.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.3}>
            <div className="mt-12 grid grid-cols-2 gap-6 border-t border-[color:var(--border)] pt-10 md:grid-cols-4">
              {stats.map((s) => (
                <div key={s.label}>
                  <p className="font-display text-4xl text-[color:var(--sea)]">{s.value}</p>
                  <p className="mt-2 text-xs uppercase tracking-[0.2em] text-[color:var(--ink-soft)]">
                    {s.label}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
