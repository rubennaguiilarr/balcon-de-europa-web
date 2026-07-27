import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Reveal } from "./Reveal";

type Category =
  | "Desayunos"
  | "Bebidas"
  | "Tapas"
  | "Hamburguesas"
  | "Pizzas"
  | "Principales";

const menu: Record<Category, { name: string; desc: string }[]> = {
  Desayunos: [
    { name: "Tostada con tomate", desc: "Pan artesano, aceite de oliva virgen extra y tomate rallado." },
    { name: "Café & bollería", desc: "Croissant recién horneado o napolitana de chocolate." },
    { name: "Zumo natural", desc: "Naranjas de la vega mediterránea, recién exprimidas." },
    { name: "Sándwich mixto", desc: "Jamón cocido y queso fundido en pan de cristal." },
  ],
  Bebidas: [
    { name: "Cafés", desc: "Espresso, cortado, con leche o americano." },
    { name: "Cervezas", desc: "Nacionales, artesanas y sin alcohol bien frías." },
    { name: "Refrescos", desc: "Clásicos, tónicas premium y bebidas naturales." },
    { name: "Vinos & sangría", desc: "Selección andaluza y de la casa." },
  ],
  Tapas: [
    { name: "Brocheta de pollo", desc: "Marinada al limón con especias mediterráneas." },
    { name: "Ensalada Maro", desc: "Nuestra ensalada de la casa, con toque marinero." },
    { name: "Croquetas caseras", desc: "Cremosas por dentro, doradas por fuera." },
    { name: "Boquerones", desc: "En vinagre o fritos, a la manera andaluza." },
  ],
  Hamburguesas: [
    { name: "Hamburguesa completa", desc: "Ternera 100%, queso, bacon, huevo y patatas caseras." },
    { name: "Hamburguesa con queso", desc: "La clásica, con queso fundido y salsa de la casa." },
    { name: "Vegetal", desc: "Verduras a la plancha, aguacate y queso curado." },
  ],
  Pizzas: [
    { name: "Margarita", desc: "Tomate, mozzarella y albahaca fresca." },
    { name: "Cuatro quesos", desc: "Mezcla artesanal de quesos fundidos." },
    { name: "Prosciutto", desc: "Jamón, rúcula y virutas de parmesano." },
  ],
  Principales: [
    { name: "Merluza a la plancha", desc: "Con guarnición de temporada y aceite de oliva." },
    { name: "Entrecot Roquefort", desc: "A la brasa con salsa cremosa de queso azul." },
    { name: "Pescado del día", desc: "Fresco del mercado, preguntar al camarero." },
    { name: "Arroz marinero", desc: "Con marisco y toque de azafrán." },
  ],
};

const categories = Object.keys(menu) as Category[];

export function Menu() {
  const [active, setActive] = useState<Category>("Tapas");

  return (
    <section id="carta" className="relative bg-white py-28 md:py-40">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="mb-16 flex flex-col items-center text-center">
          <Reveal>
            <p className="mb-6 text-[11px] uppercase tracking-[0.4em] text-[color:var(--sea)]">
              La carta
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="font-display text-5xl leading-[1.05] md:text-7xl">
              Sabores <span className="italic font-serif">del sur</span>.
            </h2>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="mt-6 max-w-xl text-[color:var(--ink-soft)]">
              Cocina mediterránea sencilla, honesta y de producto. Precio medio
              <span className="font-medium text-[color:var(--ink)]"> 10 – 20 € </span>
              por persona.
            </p>
          </Reveal>
        </div>

        <Reveal>
          <div className="mb-12 flex flex-wrap justify-center gap-2">
            {categories.map((c) => (
              <button
                key={c}
                onClick={() => setActive(c)}
                className={`relative rounded-full border px-5 py-2.5 text-xs uppercase tracking-[0.22em] transition-all duration-500 ${
                  active === c
                    ? "border-[color:var(--sea)] bg-[color:var(--sea)] text-white"
                    : "border-[color:var(--border)] bg-white text-[color:var(--ink-soft)] hover:border-[color:var(--sea)] hover:text-[color:var(--sea)]"
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </Reveal>

        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 20, filter: "blur(6px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            exit={{ opacity: 0, y: -10, filter: "blur(6px)" }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="grid grid-cols-1 gap-5 md:grid-cols-2"
          >
            {menu[active].map((item) => (
              <div
                key={item.name}
                className="hover-lift group rounded-2xl border border-[color:var(--border)] bg-white p-8"
              >
                <div className="flex items-start justify-between gap-4">
                  <h3 className="font-display text-2xl leading-tight">{item.name}</h3>
                  <span className="mt-2 h-px flex-1 translate-y-2 border-t border-dashed border-[color:var(--border)] transition-all duration-500 group-hover:border-[color:var(--sea)]" />
                  <span className="mt-2 text-[color:var(--olive)]">◈</span>
                </div>
                <p className="mt-3 text-[15px] leading-relaxed text-[color:var(--ink-soft)]">
                  {item.desc}
                </p>
              </div>
            ))}
          </motion.div>
        </AnimatePresence>

        <Reveal>
          <p className="mt-16 text-center text-xs uppercase tracking-[0.3em] text-[color:var(--ink-soft)]">
            Carta orientativa. Consulta sugerencias del día en el restaurante.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
