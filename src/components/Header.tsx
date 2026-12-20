import Image from "next/image";
import Link from "next/link";
import { site, whatsappLink } from "@/data/site";

const links = [
  { href: "/#inicio", label: "Início" },
  { href: "/#portfolio", label: "Portfólio" },
  { href: "/#servicos", label: "Serviços" },
  { href: "/#sobre", label: "Sobre" },
  { href: "/#contato", label: "Contato" },
];

export function Logo({ className = "h-9" }: { className?: string }) {
  return (
    <Link href="/#inicio" aria-label={site.name}>
      <Image src="/brand/logo-horizontal.png" alt={site.name} width={900} height={252} className={`${className} w-auto`} />
    </Link>
  );
}

export function Header() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-background/80 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5">
        <Logo />
        <nav className="hidden gap-8 md:flex" aria-label="Principal">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className="text-sm text-white/80 transition hover:text-brand">
              {l.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <a
            href={whatsappLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-brand px-4 py-2 text-sm font-bold text-background transition hover:bg-amber"
          >
            WhatsApp
          </a>
          <details className="relative md:hidden">
            <summary className="cursor-pointer list-none rounded-full border border-white/20 px-3 py-2 text-sm">Menu</summary>
            <nav className="absolute right-0 mt-2 flex w-44 flex-col rounded-xl border border-white/10 bg-graphite p-2">
              {links.map((l) => (
                <Link key={l.href} href={l.href} className="rounded-lg px-3 py-2 text-sm hover:bg-white/10">
                  {l.label}
                </Link>
              ))}
            </nav>
          </details>
        </div>
      </div>
    </header>
  );
}
