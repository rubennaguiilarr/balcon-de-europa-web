import { useState, type FormEvent } from "react";
import { toast } from "sonner";
import reserveImg from "@/assets/reserve.jpg";
import { Reveal } from "./Reveal";
import { MagneticButton } from "./MagneticButton";

export function Reservation() {
  const [loading, setLoading] = useState(false);

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      (e.target as HTMLFormElement).reset();
      toast.success("¡Reserva enviada! Te confirmaremos pronto.");
    }, 800);
  };

  const field =
    "w-full rounded-lg border border-white/25 bg-white/10 px-4 py-3.5 text-[15px] text-white placeholder:text-white/50 backdrop-blur-md transition-all duration-300 focus:border-white/60 focus:bg-white/15 focus:outline-none";

  return (
    <section id="reservas" className="relative overflow-hidden py-28 md:py-40">
      <div className="absolute inset-0 -z-10">
        <img
          src={reserveImg}
          alt=""
          loading="lazy"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-[color:var(--sea-deep)]/85 via-[color:var(--sea)]/70 to-black/75" />
      </div>

      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-16 px-6 lg:grid-cols-2 lg:gap-24 lg:px-10">
        <div className="flex flex-col justify-center text-black">
          <Reveal>
            <p className="mb-6 text-[11px] uppercase tracking-[0.4em] text-black/70">
              Reservas
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="font-display text-5xl leading-[1.05] md:text-6xl lg:text-7xl">
              Guarda tu <span className="italic font-serif">balcón</span> al Mediterráneo.
            </h2>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="mt-8 max-w-md text-black/80">
              Rellena el formulario y te confirmaremos tu mesa por teléfono o
              email. Recomendamos reservar los fines de semana y en verano.
            </p>
          </Reveal>
        </div>

        <Reveal delay={0.2}>
          <form
            onSubmit={submit}
            className="glass-dark rounded-3xl p-8 shadow-2xl md:p-10"
          >
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <input required placeholder="Nombre" className={field} />
              <input required type="tel" placeholder="Teléfono" className={field} />
              <input required type="email" placeholder="Email" className={`${field} sm:col-span-2`} />
              <input required type="date" className={field} />
              <input required type="time" className={field} />
              <input
                required
                type="number"
                min={1}
                max={20}
                placeholder="Personas"
                className={`${field} sm:col-span-2`}
              />
              <textarea
                rows={3}
                placeholder="Mensaje (opcional)"
                className={`${field} sm:col-span-2 resize-none`}
              />
            </div>
            <div className="mt-6 flex justify-end">
              <MagneticButton size="lg">
                {loading ? "Enviando…" : "Reservar mesa"}
              </MagneticButton>
            </div>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
