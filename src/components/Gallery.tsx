import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X } from "lucide-react";
import { Reveal } from "./Reveal";
import img1 from "@/assets/food1.jpg";
import img2 from "@/assets/food2.jpg";
import img3 from "@/assets/village.jpg";
import img4 from "@/assets/terrace.jpg";
import img5 from "@/assets/burger.jpg";
import img6 from "@/assets/cliffs.jpg";
import img7 from "@/assets/intro.jpg";
import img8 from "@/assets/views.jpg";

const images = [
  { src: img1, alt: "Tapas mediterráneas", span: "row-span-2" },
  { src: img4, alt: "Terraza al atardecer", span: "" },
  { src: img2, alt: "Desayuno en la terraza", span: "" },
  { src: img6, alt: "Acantilados de Maro", span: "row-span-2" },
  { src: img3, alt: "Calles blancas de Maro", span: "" },
  { src: img5, alt: "Hamburguesa gourmet", span: "" },
  { src: img8, alt: "Vistas panorámicas", span: "row-span-2 col-span-2" },
  { src: img7, alt: "Ambiente interior", span: "" },
];

export function Gallery() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section id="galeria" className="relative bg-[color:var(--sand-light)] py-28 md:py-40">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="mb-16 text-center">
          <Reveal>
            <p className="mb-6 text-[11px] uppercase tracking-[0.4em] text-[color:var(--sea)]">
              Galería
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="font-display text-5xl leading-[1.05] md:text-7xl">
              Instantes <span className="italic font-serif">al sol</span>.
            </h2>
          </Reveal>
        </div>

        <div className="grid auto-rows-[180px] grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
          {images.map((img, i) => (
            <Reveal key={i} delay={(i % 4) * 0.06} className={img.span}>
              <button
                onClick={() => setOpen(i)}
                className="zoom-slow group relative block h-full w-full overflow-hidden rounded-xl soft-shadow"
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
              </button>
            </Reveal>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {open !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-6"
            onClick={() => setOpen(null)}
          >
            <button
              onClick={() => setOpen(null)}
              className="absolute right-6 top-6 rounded-full glass-dark p-3 text-white"
              aria-label="Cerrar"
            >
              <X size={20} />
            </button>
            <motion.img
              key={open}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.4 }}
              src={images[open].src}
              alt={images[open].alt}
              className="max-h-[85vh] max-w-[92vw] rounded-lg object-contain"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
