"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

const slides = [
  "/portfolio/familia/01.jpg",
  "/portfolio/criancas/02.jpg",
  "/portfolio/formatura/01.jpg",
  "/portfolio/familia/06.jpg",
];

/** Faixa de fotos em largura total, com troca suave e setas. */
export function HeroSlider() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const t = setInterval(() => setI((v) => (v + 1) % slides.length), 5000);
    return () => clearInterval(t);
  }, [paused]);

  const go = (d: number) => setI((v) => (v + d + slides.length) % slides.length);

  return (
    <section
      aria-label="Destaques do portfólio"
      className="relative h-[60vh] min-h-80 w-full overflow-hidden bg-soft md:h-[85vh]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {slides.map((src, n) => (
        <Image
          key={src}
          src={src}
          alt=""
          fill
          priority={n === 0}
          sizes="100vw"
          className={`object-cover transition-opacity duration-1000 ${n === i ? "opacity-100" : "opacity-0"}`}
        />
      ))}
      <button
        onClick={() => go(-1)}
        aria-label="Foto anterior"
        className="absolute left-3 top-1/2 -translate-y-1/2 px-3 py-4 text-2xl text-white/80 transition hover:text-white"
      >
        ‹
      </button>
      <button
        onClick={() => go(1)}
        aria-label="Próxima foto"
        className="absolute right-3 top-1/2 -translate-y-1/2 px-3 py-4 text-2xl text-white/80 transition hover:text-white"
      >
        ›
      </button>
      <div className="absolute inset-x-0 bottom-5 flex justify-center gap-2">
        {slides.map((s, n) => (
          <button
            key={s}
            onClick={() => setI(n)}
            aria-label={`Ir para a foto ${n + 1}`}
            className={`h-1.5 w-1.5 rounded-full transition ${n === i ? "bg-white" : "bg-white/50"}`}
          />
        ))}
      </div>
    </section>
  );
}
