import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import viewsImg from "@/assets/views.jpg";
import { Reveal } from "./Reveal";

export function Views() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["-15%", "15%"]);
  const scale = useTransform(scrollYProgress, [0, 1], [1.1, 1.25]);

  return (
    <section ref={ref} className="relative h-[100vh] w-full overflow-hidden">
      <motion.div style={{ y, scale }} className="absolute inset-0">
        <img
          src={viewsImg}
          alt="Vistas panorámicas del Mediterráneo desde Maro"
          width={1920}
          height={1080}
          loading="lazy"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-black/35" />
      </motion.div>

      <div className="relative z-10 mx-auto flex h-full max-w-5xl flex-col items-center justify-center px-6 text-center text-white">
        <Reveal>
          <p className="mb-6 text-[11px] uppercase tracking-[0.5em] text-white/70">
            El paisaje
          </p>
        </Reveal>
        <Reveal delay={0.1}>
          <h2 className="font-display text-5xl leading-[1.05] md:text-7xl lg:text-8xl">
            El mar cambia de <span className="italic font-serif">color</span> cada hora.
          </h2>
        </Reveal>
        <Reveal delay={0.25}>
          <p className="mt-10 max-w-2xl text-lg leading-relaxed text-white/85 md:text-xl">
            Acantilados vertiginosos, calas escondidas y un horizonte que
            respira. Maro es de esos lugares donde el tiempo, sencillamente,
            se detiene.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
