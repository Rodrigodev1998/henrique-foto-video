import Image from "next/image";
import Link from "next/link";
import { site, whatsappLink } from "@/data/site";

const links = [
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
    <header className="fixed inset-x-0 top-0 z-50 border-b border-line bg-background/85 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5">
        <Logo />
        <nav className="hidden items-center gap-9 md:flex" aria-label="Principal">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className="text-xs uppercase tracking-[0.22em] text-muted transition hover:text-foreground">
              {l.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-5">
          <span aria-hidden="true" className="hidden h-7 w-px bg-ink md:block" />
          <a
            href={whatsappLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="border border-ink px-5 py-2.5 text-xs uppercase tracking-[0.22em] transition hover:bg-ink hover:text-white"
          >
            Contato
          </a>
          <details className="relative md:hidden">
            <summary className="cursor-pointer list-none rounded-full border border-line px-4 py-2.5 text-sm">Menu</summary>
            <nav className="absolute right-0 mt-2 flex w-44 flex-col rounded-xl border border-line bg-background p-2 shadow-lg">
              {links.map((l) => (
                <Link key={l.href} href={l.href} className="rounded-lg px-3 py-2 text-sm hover:bg-soft">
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
