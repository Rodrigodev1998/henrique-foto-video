import Image from "next/image";
import Link from "next/link";
import { coverOf, portfolio } from "@/data/portfolio";
import { Reveal } from "./Fx";

export function CategoryGrid() {
  return (
    <section id="portfolio" className="mx-auto max-w-7xl px-5 py-24">
      <Reveal className="grid gap-6 md:grid-cols-2 md:items-end">
        <h2 className="display text-4xl md:text-6xl">
          Escolha o <strong>tipo de ensaio.</strong>
        </h2>
        <p className="text-muted md:max-w-md">Clique em uma categoria para ver a galeria completa de fotos e vídeos.</p>
      </Reveal>

      <div className="mt-14 grid gap-x-5 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
        {portfolio.map((c, i) => {
          const photos = c.items.filter((m) => m.type === "foto").length;
          const videos = c.items.length - photos;
          return (
            <Reveal key={c.slug} delay={(i % 4) * 100}>
              <Link href={`/portfolio/${c.slug}`} className="group block outline-offset-4 focus-visible:outline-2 focus-visible:outline-brand">
                <div className="relative aspect-[4/5] overflow-hidden bg-soft">
                  <Image
                    src={coverOf(c).src}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover transition duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="mt-4 flex items-baseline justify-between gap-3 border-b border-line pb-4 transition group-hover:border-ink">
                  <h3 className="display text-2xl">{c.name}</h3>
                  <span className="text-xs text-muted">
                    {photos} fotos{videos > 0 ? ` · ${videos} vídeo${videos > 1 ? "s" : ""}` : ""}
                  </span>
                </div>
                <p className="mt-3 text-sm text-muted">{c.blurb}</p>
              </Link>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
