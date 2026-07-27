import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Reveal } from "./Reveal";

const faqs = [
  {
    q: "¿Es necesario reservar?",
    a: "No es imprescindible, pero en fines de semana y temporada alta lo recomendamos para asegurarte tu mesa con vistas.",
  },
  {
    q: "¿Hay terraza?",
    a: "Sí. Nuestra terraza es el corazón del restaurante, con vistas abiertas al Mediterráneo y a los acantilados de Maro.",
  },
  {
    q: "¿Se puede desayunar?",
    a: "Servimos desayunos todos los días desde primera hora: tostadas, cafés, bollería y zumo natural.",
  },
  {
    q: "¿Aceptan familias?",
    a: "Somos un restaurante familiar. Los niños son siempre bienvenidos, y disponemos de opciones para todas las edades.",
  },
  {
    q: "¿Está cerca de la Cueva de Nerja?",
    a: "A solo 500 metros. Somos la parada perfecta antes o después de visitarla.",
  },
  {
    q: "¿Se puede ir aunque no esté alojado en los apartamentos?",
    a: "Por supuesto. El restaurante está abierto a todo el mundo, estés o no alojado con nosotros.",
  },
];

export function FAQ() {
  return (
    <section className="relative bg-white py-28 md:py-40">
      <div className="mx-auto max-w-4xl px-6 lg:px-10">
        <div className="mb-16 text-center">
          <Reveal>
            <p className="mb-6 text-[11px] uppercase tracking-[0.4em] text-[color:var(--sea)]">
              Preguntas frecuentes
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="font-display text-5xl leading-[1.05] md:text-6xl">
              Lo que <span className="italic font-serif">quieres saber</span>.
            </h2>
          </Reveal>
        </div>

        <Reveal>
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((f, i) => (
              <AccordionItem
                key={i}
                value={`item-${i}`}
                className="border-b border-[color:var(--border)]"
              >
                <AccordionTrigger className="py-6 text-left font-serif text-xl text-[color:var(--ink)] hover:no-underline">
                  {f.q}
                </AccordionTrigger>
                <AccordionContent className="pb-6 text-[15px] leading-relaxed text-[color:var(--ink-soft)]">
                  {f.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Reveal>
      </div>
    </section>
  );
}
