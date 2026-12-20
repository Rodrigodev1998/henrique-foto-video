"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import { toEmbedUrl, type MediaItem } from "@/data/portfolio";

type Filter = "todos" | "foto" | "video";

export function Gallery({ items, category }: { items: MediaItem[]; category: string }) {
  const [filter, setFilter] = useState<Filter>("todos");
  const [open, setOpen] = useState<number | null>(null);

  const list = filter === "todos" ? items : items.filter((m) => m.type === filter);
  const hasVideos = items.some((m) => m.type === "video");

  const close = useCallback(() => setOpen(null), []);
  const step = useCallback(
    (d: number) => setOpen((i) => (i === null ? i : (i + d + list.length) % list.length)),
    [list.length],
  );

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [open, close, step]);

  const current = open !== null ? list[open] : null;
  const embed = current?.type === "video" ? toEmbedUrl(current.video) : null;

  return (
    <>
      {hasVideos && (
        <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filtrar por tipo">
          {(
            [
              ["todos", "Tudo"],
              ["foto", "Fotos"],
              ["video", "Vídeos"],
            ] as const
          ).map(([k, label]) => (
            <button
              key={k}
              role="tab"
              aria-selected={filter === k}
              onClick={() => setFilter(k)}
              className={`rounded-full border px-5 py-2 text-sm transition ${
                filter === k ? "border-brand bg-brand font-bold text-background" : "border-white/20 text-white/80 hover:border-brand hover:text-brand"
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      )}

      <div className="mt-8 columns-1 gap-4 sm:columns-2 lg:columns-3">
        {list.map((m, i) => (
          <button
            key={m.src}
            onClick={() => setOpen(i)}
            className="group relative mb-4 block w-full break-inside-avoid overflow-hidden rounded-xl bg-graphite text-left outline-offset-4 focus-visible:outline-2 focus-visible:outline-brand"
            aria-label={`Abrir ${m.title}`}
          >
            <div className="overflow-hidden">
              <Image
                src={m.src}
                alt={`${m.title} (${category})`}
                width={m.width}
                height={m.height}
                loading={i < 6 ? "eager" : "lazy"}
                sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                className="h-auto w-full transition duration-500 group-hover:scale-105"
              />
            </div>
            {m.type === "video" && (
              <span className="absolute right-3 top-3 rounded-full bg-black/70 px-3 py-1 text-xs">▶ {m.duration ?? "Vídeo"}</span>
            )}
          </button>
        ))}
      </div>

      {current && (
        <div role="dialog" aria-modal="true" aria-label={current.title} className="fixed inset-0 z-[90] flex flex-col bg-black" onClick={close}>
          <div className="flex items-center justify-between px-5 py-4 text-sm" onClick={(e) => e.stopPropagation()}>
            <span className="text-white/70">
              {open! + 1} / {list.length}
            </span>
            <button autoFocus onClick={close} className="rounded-full border border-white/30 px-4 py-1.5 hover:border-brand hover:text-brand">
              Fechar ✕
            </button>
          </div>

          <div className="relative flex min-h-0 flex-1 items-center justify-center px-4 pb-6 md:px-16">
            <button
              onClick={(e) => {
                e.stopPropagation();
                step(-1);
              }}
              aria-label="Anterior"
              className="absolute left-2 z-10 rounded-full bg-black/60 px-4 py-3 text-xl hover:text-brand md:left-5"
            >
              ←
            </button>
            <div className="relative h-full w-full max-w-5xl" onClick={(e) => e.stopPropagation()}>
              {embed ? (
                <iframe
                  src={embed}
                  title={current.title}
                  allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                  allowFullScreen
                  className="absolute inset-0 m-auto aspect-video w-full max-h-full rounded-lg"
                />
              ) : (
                <>
                  <Image src={current.src} alt={current.title} fill sizes="100vw" className="object-contain" />
                  {current.type === "video" && (
                    <p className="absolute inset-x-0 bottom-4 text-center text-sm text-white/70">Vídeo disponível em breve</p>
                  )}
                </>
              )}
            </div>
            <button
              onClick={(e) => {
                e.stopPropagation();
                step(1);
              }}
              aria-label="Próxima"
              className="absolute right-2 z-10 rounded-full bg-black/60 px-4 py-3 text-xl hover:text-brand md:right-5"
            >
              →
            </button>
          </div>
        </div>
      )}
    </>
  );
}
