import Image from "next/image";
import { services, site, whatsappLink } from "@/data/site";
import { Reveal } from "./Fx";
import { Logo } from "./Header";

export function Services() {
  return (
    <section id="servicos" className="bg-graphite/50 py-24">
      <div className="mx-auto max-w-7xl px-5">
        <Reveal>
          <p className="eyebrow">Serviços</p>
          <h2 className="mt-4 font-display text-4xl font-semibold md:text-5xl">O que eu faço</h2>
        </Reveal>
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((s, i) => (
            <Reveal key={s.title} delay={i * 100}>
              <article className="h-full rounded-2xl border border-white/10 bg-background p-6 transition hover:-translate-y-1 hover:border-brand/60">
                <span className="font-display text-sm text-brand">0{i + 1}</span>
                <h3 className="mt-6 font-display text-xl">{s.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-white/65">{s.text}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

const pillars = [
  ["Autêntica", "Capturas reais que preservam a emoção genuína de cada cena."],
  ["Cinematográfica", "Direção de luz, enquadramento e ritmo visual de alto padrão."],
  ["Precisa", "Técnica apurada em foto e vídeo, do planejamento à pós-produção."],
  ["Versátil", "Presença marcante em eventos, retratos, campanhas e digital."],
];

export function About() {
  return (
    <section id="sobre" className="mx-auto grid max-w-7xl gap-12 px-5 py-24 lg:grid-cols-2">
      <div>
        <p className="eyebrow">Sobre</p>
        <h2 className="mt-4 font-display text-4xl font-semibold md:text-5xl">
          Olhar atento para o que é <span className="text-brand">real.</span>
        </h2>
        {/* TODO: substituir pelo texto real do Henrique */}
        <p className="mt-6 max-w-lg leading-relaxed text-white/70">
          Sou o Henrique, fotógrafo e videomaker em {site.city}. Meu trabalho é transformar momentos espontâneos em imagens
          que continuam emocionando com o passar do tempo.
        </p>
        <Reveal className="mt-8 max-w-sm">
          <div className="relative">
            <div aria-hidden="true" className="absolute -bottom-3 -right-3 h-full w-full rounded-2xl border-2 border-brand/70" />
            <Image
              src="/brand/henrique.jpg"
              alt="Henrique, fotógrafo e videomaker"
              width={900}
              height={900}
              sizes="(min-width: 1024px) 24rem, 90vw"
              className="relative aspect-square w-full rounded-2xl object-cover"
            />
          </div>
        </Reveal>
      </div>
      <dl className="grid gap-4 sm:grid-cols-2">
        {pillars.map(([t, d]) => (
          <div key={t} className="rounded-2xl border border-white/10 p-6">
            <dt className="font-display text-lg text-brand">{t}</dt>
            <dd className="mt-2 text-sm leading-relaxed text-white/65">{d}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

export function Contact() {
  return (
    <section id="contato" className="relative overflow-hidden bg-brand py-24 text-background">
      <Image
        src="/brand/simbolo.png"
        alt=""
        width={700}
        height={732}
        className="float pointer-events-none absolute -right-16 top-1/2 w-80 -translate-y-1/2 opacity-10 invert md:right-10 md:w-[28rem]"
      />
      <div className="relative mx-auto max-w-7xl px-5">
        <h2 className="max-w-2xl font-display text-4xl font-semibold leading-tight md:text-6xl">
          Seu próximo projeto começa com uma conversa.
        </h2>
        <div className="mt-10 flex flex-wrap gap-4">
          <a
            href={whatsappLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-background px-7 py-3 font-bold text-brand transition hover:bg-graphite"
          >
            Chamar no WhatsApp
          </a>
          <a
            href={`https://instagram.com/${site.instagram}`}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full border-2 border-background px-7 py-3 font-bold transition hover:bg-background hover:text-brand"
          >
            @{site.instagram}
          </a>
        </div>
        <p className="mt-8 text-sm">{site.email}</p>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-white/10 py-10">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-5">
        <Logo className="h-8" />
        <p className="text-xs text-white/50">© 2026 {site.name}. Todos os direitos reservados.</p>
      </div>
    </footer>
  );
}
