import { Instagram, Facebook } from "lucide-react";

const nav = [
  { label: "Inicio", href: "#inicio" },
  { label: "Nosotros", href: "#nosotros" },
  { label: "Carta", href: "#carta" },
  { label: "Galería", href: "#galeria" },
  { label: "Entorno", href: "#entorno" },
  { label: "Alojamiento", href: "#alojamiento" },
  { label: "Contacto", href: "#contacto" },
];

export function Footer() {
  return (
    <footer className="relative bg-[color:var(--ink)] text-white">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-14 px-6 py-20 lg:grid-cols-4 lg:gap-10 lg:px-10">
        <div className="lg:col-span-2">
          <div className="flex items-baseline gap-1 font-display text-3xl">
            <span className="italic">Balcón</span>
            <span className="text-xs uppercase tracking-[0.3em] opacity-60">de</span>
            <span className="italic">Maro</span>
          </div>
          <p className="mt-6 max-w-md font-serif text-lg italic text-white/70">
            Un balcón familiar frente al Mediterráneo, en uno de los rincones
            más bonitos de la Costa del Sol.
          </p>
          <div className="mt-8 flex gap-3">
            <a
              href="#"
              aria-label="Instagram"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/20 transition-all duration-500 hover:border-white/60 hover:bg-white hover:text-[color:var(--ink)]"
            >
              <Instagram size={16} strokeWidth={1.6} />
            </a>
            <a
              href="#"
              aria-label="Facebook"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/20 transition-all duration-500 hover:border-white/60 hover:bg-white hover:text-[color:var(--ink)]"
            >
              <Facebook size={16} strokeWidth={1.6} />
            </a>
          </div>
        </div>

        <div>
          <p className="mb-5 text-xs uppercase tracking-[0.3em] text-white/50">Navegación</p>
          <ul className="space-y-3 text-sm text-white/80">
            {nav.map((n) => (
              <li key={n.href}>
                <a href={n.href} className="transition-colors hover:text-white">
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="mb-5 text-xs uppercase tracking-[0.3em] text-white/50">Visítanos</p>
          <address className="not-italic space-y-3 text-sm leading-relaxed text-white/80">
            <p>C/ Real, 2<br />29787 Maro · Málaga</p>
            <p>
              <a href="tel:+34672678018" className="hover:text-white">
                +34 672 67 80 18
              </a>
            </p>
            <p>Todos los días · 11:00 — 00:00</p>
          </address>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-6 py-6 text-xs text-white/50 sm:flex-row lg:px-10">
          <p>© {new Date().getFullYear()} Balcón de Maro. Todos los derechos reservados.</p>
          <p>Costa del Sol · Andalucía</p>
        </div>
      </div>
    </footer>
  );
}
