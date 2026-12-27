import { whatsappLink } from "@/data/site";

export function Hero() {
  return (
    <section id="inicio" className="mx-auto max-w-7xl px-5 pb-14 pt-32 md:pt-40">
      <h1 className="sr-only">Henrique Foto e Vídeo</h1>
      <div className="grid gap-10 md:grid-cols-2 md:items-end">
        <p className="display text-4xl md:text-5xl">
          Foto e vídeo espontâneos, que <strong>eternizam a sua história.</strong>
        </p>
        <div>
          <p className="text-muted">
            <span className="font-medium text-foreground">Foto e vídeo</span> para família, crianças, gestante e formatura,
            com direção de luz, enquadramento e ritmo visual de alto padrão.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-6">
            <a
              href="#portfolio"
              className="rounded-full bg-ink px-7 py-3.5 text-sm font-medium text-white transition hover:bg-brand hover:text-ink"
            >
              Ver portfólio
            </a>
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="border-b border-brand pb-0.5 text-sm font-medium transition hover:border-ink"
            >
              Pedir orçamento
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Marquee() {
  const phrase = "IDENTIDADE VISUAL • FOTO & VÍDEO • ";
  return (
    <div className="overflow-hidden border-y border-line py-5" aria-hidden="true">
      <p className="marquee-text whitespace-nowrap font-display text-3xl font-light tracking-tight text-foreground/15 md:text-5xl">
        {phrase.repeat(8)}
      </p>
    </div>
  );
}
