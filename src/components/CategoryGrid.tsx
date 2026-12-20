import Image from "next/image";
import Link from "next/link";
import { coverOf, portfolio } from "@/data/portfolio";
import { Reveal } from "./Fx";

export function CategoryGrid() {
  return (
    <section id="portfolio" className="mx-auto max-w-7xl px-5 py-24">
      <Reveal>
        <p className="eyebrow">Portfólio</p>
        <h2 className="mt-4 font-display text-4xl font-semibold md:text-5xl">
          Escolha o <span className="text-brand">tipo de ensaio</span>
        </h2>
        <p className="mt-4 max-w-xl text-white/65">Clique em uma categoria para ver a galeria completa de fotos e vídeos.</p>
      </Reveal>

      <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {portfolio.map((c, i) => {
          const photos = c.items.filter((m) => m.type === "foto").length;
          const videos = c.items.length - photos;
          return (
            <Reveal key={c.slug} delay={(i % 4) * 120}>
              <Link
                href={`/portfolio/${c.slug}`}
                className="group relative block aspect-[4/5] overflow-hidden rounded-2xl bg-graphite outline-offset-4 focus-visible:outline-2 focus-visible:outline-brand"
              >
                <Image
                  src={coverOf(c).src}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover transition duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />
                <Image
                  src="/brand/simbolo.png"
                  alt=""
                  width={700}
                  height={732}
                  className="absolute right-4 top-4 w-9 opacity-0 transition duration-500 group-hover:rotate-[360deg] group-hover:opacity-100"
                />
                <div className="absolute inset-x-0 bottom-0 p-6">
                  <p className="eyebrow !text-[0.65rem]">
                    {photos} fotos{videos > 0 ? ` · ${videos} vídeo${videos > 1 ? "s" : ""}` : ""}
                  </p>
                  <h3 className="mt-2 font-display text-3xl">{c.name}</h3>
                  <p className="mt-2 text-sm text-white/70">{c.blurb}</p>
                  <span className="mt-4 inline-block translate-y-2 text-sm font-bold text-brand opacity-0 transition duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                    Ver galeria →
                  </span>
                </div>
              </Link>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
