import { Coffee, UtensilsCrossed, Sandwich, Sunset } from "lucide-react";
import { Reveal } from "./Reveal";

const items = [
  {
    icon: Coffee,
    title: "Desayunos",
    desc: "Tostadas, café recién hecho y zumo natural con vistas al mar.",
  },
  {
    icon: Sandwich,
    title: "Tapas",
    desc: "Sabores mediterráneos para compartir a media mañana o al atardecer.",
  },
  {
    icon: UtensilsCrossed,
    title: "Comidas",
    desc: "Pescados, carnes y ensaladas frescas. Cocina de siempre, hecha con cariño.",
  },
  {
    icon: Sunset,
    title: "Cenas con vistas",
    desc: "El horizonte tiñe el cielo. La terraza se convierte en un balcón dorado.",
  },
];

export function Experience() {
  return (
    <section className="relative overflow-hidden bg-[color:var(--sand-light)] py-28 md:py-40">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="mb-20 max-w-2xl">
          <Reveal>
            <p className="mb-6 text-[11px] uppercase tracking-[0.4em] text-[color:var(--sea)]">
              La experiencia
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="font-display text-5xl leading-[1.05] md:text-6xl">
              De la mañana a la <span className="italic font-serif">última luz</span>.
            </h2>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          {items.map((item, i) => (
            <Reveal key={item.title} delay={i * 0.08}>
              <div className="hover-lift group relative flex h-full flex-col rounded-2xl border border-white/70 bg-white/60 p-10 backdrop-blur-sm">
                <div className="mb-8 flex h-14 w-14 items-center justify-center rounded-full border border-[color:var(--sea)]/20 text-[color:var(--sea)] transition-colors duration-500 group-hover:bg-[color:var(--sea)] group-hover:text-white">
                  <item.icon size={22} strokeWidth={1.4} />
                </div>
                <h3 className="font-display text-3xl leading-tight">{item.title}</h3>
                <p className="mt-4 text-[15px] leading-relaxed text-[color:var(--ink-soft)]">
                  {item.desc}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
