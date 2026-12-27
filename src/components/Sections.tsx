import Image from "next/image";
import { services, site, whatsappLink } from "@/data/site";
import { Reveal } from "./Fx";
import { Logo } from "./Header";

export function Services() {
  return (
    <section id="servicos" className="bg-soft py-24">
      <div className="mx-auto max-w-7xl px-5">
        <Reveal className="grid gap-6 md:grid-cols-2 md:items-end">
          <h2 className="display text-4xl md:text-6xl">
            Muito além de <strong>clicar e gravar.</strong>
          </h2>
          <p className="text-muted md:max-w-md">Cada ensaio é planejado para contar a sua história com naturalidade.</p>
        </Reveal>
        <div className="mt-14 grid border-t border-line sm:grid-cols-2 lg:grid-cols-4">
          {services.map((s, i) => (
            <Reveal key={s.title} delay={i * 100}>
              <article className="h-full border-b border-line py-8 sm:pr-6 lg:border-b-0 lg:border-r lg:px-6 lg:first:pl-0 lg:last:border-r-0">
                <span className="text-xs text-muted">0{i + 1}</span>
                <h3 className="display mt-6 text-2xl">{s.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">{s.text}</p>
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
    <section id="sobre" className="mx-auto grid max-w-7xl gap-14 px-5 py-24 lg:grid-cols-2">
      <Reveal>
        <Image
          src="/brand/henrique.jpg"
          alt="Henrique, fotógrafo e videomaker"
          width={900}
          height={900}
          sizes="(min-width: 1024px) 40rem, 90vw"
          className="aspect-[4/5] w-full object-cover"
        />
      </Reveal>
      <div className="flex flex-col justify-center">
        <h2 className="display text-4xl md:text-6xl">
          Olhar atento para o que é <strong>real.</strong>
        </h2>
        {/* TODO: substituir pelo texto real do Henrique */}
        <p className="mt-6 max-w-lg leading-relaxed text-muted">
          Sou o Henrique, fotógrafo e videomaker em {site.city}. Meu trabalho é transformar momentos espontâneos em imagens
          que continuam emocionando com o passar do tempo.
        </p>
        <dl className="mt-12 grid border-t border-line sm:grid-cols-2">
          {pillars.map(([t, d]) => (
            <div key={t} className="border-b border-line py-6 sm:odd:pr-6 sm:even:pl-6">
              <dt className="display text-xl">{t}</dt>
              <dd className="mt-2 text-sm leading-relaxed text-muted">{d}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

export function Contact() {
  return (
    <section id="contato" className="relative flex min-h-[26rem] items-center justify-center overflow-hidden bg-ink">
      <Image src="/portfolio/gestante/05.jpg" alt="" fill sizes="100vw" className="object-cover object-[50%_35%] opacity-70" />
      <Reveal className="relative flex flex-col items-center px-5 py-24 text-center text-white">
        <h2 className="display max-w-2xl text-3xl md:text-5xl">
          Seu próximo projeto começa com <strong>uma conversa.</strong>
        </h2>
        <a
          href={whatsappLink()}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-10 bg-brand px-12 py-5 text-sm font-medium uppercase tracking-[0.4em] text-ink transition hover:bg-white"
        >
          Contato
        </a>
        <p className="mt-8 text-sm text-white/80">{site.email}</p>
      </Reveal>
    </section>
  );
}

function SocialIcon({ href, label, children }: { href: string; label: string; children: React.ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" aria-label={label} className="text-ink transition hover:text-amber">
      <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        {children}
      </svg>
    </a>
  );
}

const strip = [
  ["familia", "03", "Família"],
  ["criancas", "01", "Crianças"],
  ["gestante", "10", "Gestante"],
  ["formatura", "05", "Formatura"],
  ["familia", "09", "Família"],
] as const;

export function Footer() {
  return (
    <footer>
      <div className="mx-auto grid max-w-7xl items-center gap-8 px-5 py-12 md:grid-cols-3">
        <div className="flex items-center gap-5 md:justify-start">
          <SocialIcon href={`https://instagram.com/${site.instagram}`} label="Instagram">
            <rect x="3" y="3" width="18" height="18" rx="5" />
            <circle cx="12" cy="12" r="4" />
            <circle cx="17.3" cy="6.7" r="0.6" fill="currentColor" />
          </SocialIcon>
          <SocialIcon href={whatsappLink()} label="WhatsApp">
            <path d="M3 21l1.6-4.6A8.5 8.5 0 1 1 8 19.6L3 21z" />
            <path d="M9 9c0 3 3 6 6 6l1.2-1.4-2-1-1 .6c-.8-.4-1.6-1.2-2-2l.6-1-1-2L9 9z" />
          </SocialIcon>
          <SocialIcon href={`mailto:${site.email}`} label="E-mail">
            <rect x="3" y="5" width="18" height="14" rx="2" />
            <path d="M3 7l9 6 9-6" />
          </SocialIcon>
        </div>
        <div className="flex justify-center">
          <Logo className="h-12" />
        </div>
        <div className="md:text-right">
          <a href="#inicio" className="text-xs uppercase tracking-[0.22em] text-muted transition hover:text-foreground">
            Voltar ao topo ↑
          </a>
        </div>
      </div>
      <div className="bg-ink px-5 py-14">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {strip.map(([slug, n, name], i) => (
            <a key={slug + n} href={`/portfolio/${slug}`} aria-label={name} className={`group block overflow-hidden ${i > 3 ? "hidden lg:block" : i > 2 ? "hidden sm:block" : ""}`}>
              <Image
                src={`/portfolio/${slug}/${n}.jpg`}
                alt=""
                width={600}
                height={750}
                sizes="(min-width: 1024px) 20vw, 33vw"
                className="aspect-[4/5] w-full object-cover transition duration-700 group-hover:scale-105"
              />
            </a>
          ))}
        </div>
        <p className="mt-10 text-center text-xs text-white/50">© 2026 {site.name}. Todos os direitos reservados.</p>
      </div>
    </footer>
  );
}
