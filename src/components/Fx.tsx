"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import Image from "next/image";

/** Atualiza --sy (px rolados) e --p (progresso 0..1) no <html> enquanto o usuário rola. */
export function ScrollFx() {
  useEffect(() => {
    const root = document.documentElement;
    let raf = 0;
    const update = () => {
      raf = 0;
      const max = root.scrollHeight - window.innerHeight;
      root.style.setProperty("--sy", String(Math.round(window.scrollY)));
      root.style.setProperty("--p", max > 0 ? String(window.scrollY / max) : "0");
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return <div aria-hidden="true" className="progress fixed inset-x-0 top-0 z-[60] h-0.5 bg-brand" />;
}

/** Faz o conteúdo aparecer suavemente quando entra na tela. */
export function Reveal({
  children,
  delay = 0,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      { threshold: 0.12 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} className={`reveal ${shown ? "in" : ""} ${className}`} style={{ "--d": `${delay}ms` } as CSSProperties}>
      {children}
    </div>
  );
}

/** Abertura do site com a logo. Aparece uma vez por sessão. */
export function Intro() {
  const [show, setShow] = useState(true);

  useEffect(() => {
    let seen = false;
    try {
      seen = sessionStorage.getItem("intro-seen") === "1";
      sessionStorage.setItem("intro-seen", "1");
    } catch {}
    const t = setTimeout(() => setShow(false), seen ? 0 : 2900);
    return () => clearTimeout(t);
  }, []);

  if (!show) return null;
  return (
    <div aria-hidden="true" className="intro fixed inset-0 z-[100] flex flex-col items-center justify-center bg-background">
      <Image src="/brand/logo-vertical.png" alt="" width={900} height={890} priority className="intro-symbol w-56 md:w-72" />
      <div className="intro-bar mt-8 h-0.5 w-40 bg-brand" />
    </div>
  );
}

/** Transição de "obturador" com o símbolo ao abrir uma galeria. */
export function Shutter() {
  return (
    <div aria-hidden="true" className="shutter pointer-events-none fixed inset-0 z-[100] flex items-center justify-center bg-background">
      <Image src="/brand/simbolo.png" alt="" width={700} height={732} className="shutter-symbol w-32 md:w-44" />
    </div>
  );
}
