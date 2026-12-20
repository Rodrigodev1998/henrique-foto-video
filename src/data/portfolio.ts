// Portfólio: cada categoria tem sua galeria de fotos (e vídeos, quando houver).
//
// COMO ADICIONAR FOTOS: ponha os arquivos nas pastas de origem e rode `node scripts/import-photos.mjs`.
// O script otimiza as imagens e atualiza src/data/photos.json automaticamente.
//
// COMO ADICIONAR UMA CATEGORIA NOVA: inclua a pasta em scripts/import-photos.mjs e um bloco em `portfolio` abaixo.
//
// COMO ADICIONAR UM VÍDEO: inclua um item com type "video", `video` com o link do YouTube/Vimeo
// e `src`, `width`, `height` de uma imagem de capa.
import photos from "./photos.json";

export type MediaItem = {
  title: string;
  type: "foto" | "video";
  src: string;
  width: number;
  height: number;
  /** Link do YouTube/Vimeo (só para type "video") */
  video?: string;
  duration?: string;
};

export type PortfolioCategory = {
  slug: keyof typeof photos;
  name: string;
  blurb: string;
  /** Índice da foto usada como capa do card */
  coverIndex?: number;
  items: MediaItem[];
};

function fromFolder(slug: keyof typeof photos, name: string): MediaItem[] {
  return photos[slug].map((p, i) => ({
    title: `${name} ${i + 1}`,
    type: "foto" as const,
    src: p.src,
    width: p.width,
    height: p.height,
  }));
}

const defs: { slug: keyof typeof photos; name: string; blurb: string; coverIndex?: number }[] = [
  { slug: "familia", name: "Família", blurb: "Afeto de verdade, sem pose forçada." },
  { slug: "criancas", name: "Crianças", blurb: "Os primeiros anos, cheios de alegria e curiosidade." },
  { slug: "gestante", name: "Gestante", blurb: "A espera mais bonita, registrada com delicadeza." },
  { slug: "formatura", name: "Formatura", blurb: "A conquista, a festa e quem esteve ao seu lado." },
];

export const portfolio: PortfolioCategory[] = defs.map((d) => ({ ...d, items: fromFolder(d.slug, d.name) }));

export const getCategory = (slug: string) => portfolio.find((c) => c.slug === slug);
export const coverOf = (c: PortfolioCategory) => c.items[c.coverIndex ?? 0];

/** Converte link do YouTube/Vimeo em URL de embed. Retorna null se não reconhecer. */
export function toEmbedUrl(url?: string): string | null {
  if (!url) return null;
  try {
    const u = new URL(url);
    if (u.hostname.includes("youtube.com")) {
      const id = u.searchParams.get("v");
      return id ? `https://www.youtube.com/embed/${id}?autoplay=1` : null;
    }
    if (u.hostname === "youtu.be") return `https://www.youtube.com/embed${u.pathname}?autoplay=1`;
    if (u.hostname.includes("vimeo.com")) return `https://player.vimeo.com/video${u.pathname}?autoplay=1`;
  } catch {}
  return null;
}
