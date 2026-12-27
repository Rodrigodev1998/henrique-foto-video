import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { Gallery } from "@/components/Gallery";
import { Header } from "@/components/Header";
import { Reveal, Shutter } from "@/components/Fx";
import { Footer } from "@/components/Sections";
import { getCategory, portfolio } from "@/data/portfolio";
import { whatsappLink } from "@/data/site";

export function generateStaticParams() {
  return portfolio.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: PageProps<"/portfolio/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const c = getCategory(slug);
  return c ? { title: `${c.name} | Henrique Foto e Vídeo`, description: c.blurb } : {};
}

export default function CategoryPage({ params }: PageProps<"/portfolio/[slug]">) {
  return (
    <Suspense fallback={<div className="min-h-screen bg-background" />}>
      <CategoryContent params={params} />
    </Suspense>
  );
}

async function CategoryContent({ params }: { params: PageProps<"/portfolio/[slug]">["params"] }) {
  const { slug } = await params;
  const category = getCategory(slug);
  if (!category) notFound();

  return (
    <>
      <Shutter />
      <Header />
      <main className="mx-auto max-w-7xl px-5 pb-24 pt-28">
        <Reveal>
          <Link href="/#portfolio" className="text-sm text-muted transition hover:text-foreground">
            ← Voltar ao portfólio
          </Link>
          <h1 className="display mt-8 text-5xl md:text-8xl">
            <strong>{category.name}</strong>
          </h1>
          <p className="mt-5 max-w-xl text-lg text-muted">{category.blurb}</p>
        </Reveal>

        <div className="mt-10">
          <Gallery items={category.items} category={category.name} />
        </div>

        <section className="mt-24 border-t border-line pt-12">
          <p className="text-sm text-muted">Outras categorias</p>
          <div className="mt-5 flex flex-wrap gap-2">
            {portfolio
              .filter((c) => c.slug !== category.slug)
              .map((c) => (
                <Link
                  key={c.slug}
                  href={`/portfolio/${c.slug}`}
                  className="rounded-full border border-line px-5 py-2 text-sm transition hover:border-ink"
                >
                  {c.name}
                </Link>
              ))}
          </div>
          <a
            href={whatsappLink(`Olá, Henrique! Vi a galeria de ${category.name} e gostaria de um orçamento.`)}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-10 inline-block rounded-full bg-ink px-7 py-3.5 text-sm font-medium text-white transition hover:bg-brand hover:text-ink"
          >
            Quero um ensaio de {category.name.toLowerCase()}
          </a>
        </section>
      </main>
      <Footer />
    </>
  );
}
