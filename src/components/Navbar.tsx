import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";

const links = [
  { label: "Inicio", href: "#inicio" },
  { label: "Nosotros", href: "#nosotros" },
  { label: "Carta", href: "#carta" },
  { label: "Galería", href: "#galeria" },
  { label: "Entorno", href: "#entorno" },
  { label: "Alojamiento", href: "#alojamiento" },
  { label: "Contacto", href: "#contacto" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-500",
        scrolled
          ? "glass border-b border-white/40 py-3 shadow-[0_4px_30px_-16px_rgba(20,40,60,0.15)]"
          : "py-6",
      )}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 lg:px-10">
        <a
          href="#inicio"
          className={cn(
            "flex items-baseline gap-1 font-display text-2xl leading-none tracking-tight transition-colors",
            scrolled ? "text-[color:var(--ink)]" : "text-white",
          )}
        >
          <span className="italic">Balcón</span>
          <span className="text-xs uppercase tracking-[0.3em] opacity-60">de</span>
          <span className="italic">Maro</span>
        </a>

        <nav className="hidden items-center gap-8 lg:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className={cn(
                "text-[12px] uppercase tracking-[0.22em] transition-colors duration-300",
                scrolled
                  ? "text-[color:var(--ink-soft)] hover:text-[color:var(--sea)]"
                  : "text-white/80 hover:text-white",
              )}
            >
              {l.label}
            </a>
          ))}
          <a
            href="#reservas"
            className={cn(
              "rounded-full border px-5 py-2 text-[12px] uppercase tracking-[0.22em] transition-all duration-300",
              scrolled
                ? "border-[color:var(--sea)] bg-[color:var(--sea)] text-white hover:bg-[color:var(--sand)] hover:text-[color:var(--ink)] hover:border-[color:var(--sand)]"
                : "border-white/70 text-white hover:bg-white hover:text-[color:var(--ink)]",
            )}
          >
            Reservar
          </a>
        </nav>

        <button
          onClick={() => setOpen((v) => !v)}
          className={cn(
            "lg:hidden rounded-full p-2 transition-colors",
            scrolled ? "text-[color:var(--ink)]" : "text-white",
          )}
          aria-label="Menú"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="glass mx-6 mt-4 rounded-2xl p-6 lg:hidden"
          >
            <div className="flex flex-col gap-4">
              {links.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="text-sm uppercase tracking-[0.22em] text-[color:var(--ink)]"
                >
                  {l.label}
                </a>
              ))}
              <a
                href="#reservas"
                onClick={() => setOpen(false)}
                className="mt-2 rounded-full bg-[color:var(--sea)] px-5 py-3 text-center text-sm uppercase tracking-[0.22em] text-white"
              >
                Reservar mesa
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
