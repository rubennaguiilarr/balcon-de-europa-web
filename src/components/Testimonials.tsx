import { Reveal } from "./Reveal";

const items = [
  { text: "Las vistas son sencillamente espectaculares. Volveremos seguro.", name: "Lucía · Madrid" },
  { text: "El trato fue excelente, nos hicieron sentir como en casa.", name: "Marc · Barcelona" },
  { text: "Perfecto después de visitar la Cueva de Nerja. Una terraza única.", name: "Anna · Alemania" },
  { text: "Una terraza preciosa donde el tiempo se detiene.", name: "James · Reino Unido" },
  { text: "Comimos de maravilla y con muy buen precio. Repetiremos.", name: "Sofía · Valencia" },
  { text: "El atardecer desde aquí no se olvida.", name: "Marta · Sevilla" },
];

export function Testimonials() {
  return (
    <section className="relative bg-white py-28 md:py-40">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="mb-16 text-center">
          <Reveal>
            <p className="mb-6 text-[11px] uppercase tracking-[0.4em] text-[color:var(--sea)]">
              Nuestros clientes
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="font-display text-5xl leading-[1.05] md:text-7xl">
              Palabras <span className="italic font-serif">al sol</span>.
            </h2>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {items.map((t, i) => (
            <Reveal key={i} delay={(i % 3) * 0.08}>
              <figure className="hover-lift flex h-full flex-col justify-between rounded-2xl border border-[color:var(--border)] bg-[color:var(--sand-light)] p-10">
                <span className="font-display text-6xl leading-none text-[color:var(--sea)]/40">
                  &ldquo;
                </span>
                <blockquote className="mt-2 font-serif text-xl italic leading-relaxed text-[color:var(--ink)]">
                  {t.text}
                </blockquote>
                <figcaption className="mt-8 text-xs uppercase tracking-[0.22em] text-[color:var(--ink-soft)]">
                  — {t.name}
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
