import Image from "next/image";
import { whatsappLink } from "@/data/site";

function Rings() {
  const rings = [1, 0.82, 0.64, 0.46, 0.28];
  return (
    <svg viewBox="0 0 400 400" className="spin-rings h-full w-full" aria-hidden="true">
      {rings.map((k) => (
        <rect
          key={k}
          x={200 - 180 * k}
          y={200 - 180 * k}
          width={360 * k}
          height={360 * k}
          rx={360 * k * 0.28}
          fill="none"
          stroke="#ffd000"
          strokeOpacity={0.15 + k * 0.3}
          strokeWidth="1.5"
        />
      ))}
      <path d="M200 10v40M200 350v40M10 200h40M350 200h40" stroke="#ffd000" strokeOpacity=".6" />
    </svg>
  );
}

export function Hero() {
  return (
    <section id="inicio" className="relative flex min-h-screen items-center overflow-hidden pt-16">
      {/* anéis que giram conforme a rolagem + símbolo com parallax */}
      <div className="pointer-events-none absolute -right-32 top-1/2 h-[44rem] w-[44rem] -translate-y-1/2 opacity-60 md:right-0 md:opacity-90">
        <Rings />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="parallax-symbol">
            <Image src="/brand/simbolo.png" alt="" width={700} height={732} priority className="float w-48 md:w-64" />
          </div>
        </div>
      </div>
      <div className="absolute inset-0 bg-gradient-to-r from-background via-background/75 to-transparent md:via-background/60" />
      <div className="relative mx-auto w-full max-w-7xl px-5">
        <p className="eyebrow">Estúdio audiovisual profissional</p>
        <h1 className="mt-6 max-w-3xl font-display text-5xl font-semibold leading-[1.05] md:text-7xl">
          Foto e vídeo <span className="text-brand">espontâneos</span>, que eternizam a sua história.
        </h1>
        <p className="mt-6 max-w-xl text-lg text-white/70">
          Família, crianças, gestante e formatura, com direção de luz, enquadramento e ritmo visual de alto padrão.
        </p>
        <div className="mt-10 flex flex-wrap gap-4">
          <a href="#portfolio" className="rounded-full bg-brand px-7 py-3 font-bold text-background transition hover:bg-amber">
            Ver portfólio
          </a>
          <a
            href={whatsappLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full border border-brand/60 px-7 py-3 font-bold text-brand transition hover:bg-brand hover:text-background"
          >
            Pedir orçamento
          </a>
        </div>
      </div>
    </section>
  );
}

export function Marquee() {
  const phrase = "IDENTIDADE VISUAL • FOTO & VÍDEO • ";
  return (
    <div className="overflow-hidden border-y border-white/10 py-6" aria-hidden="true">
      <p
        className="marquee-text whitespace-nowrap font-display text-5xl font-semibold text-transparent md:text-7xl"
        style={{ WebkitTextStroke: "1px rgba(255,208,0,0.55)" }}
      >
        {phrase.repeat(6)}
      </p>
    </div>
  );
}
