import Image from "next/image";
import { WHATSAPP_URL } from "@/lib/constants";
import WhatsAppIcon from "./WhatsAppIcon";

const NAV_LINKS = [
  { href: "#categorias", label: "Productos" },
  { href: "#por-que", label: "¿Por qué SG?" },
  { href: "#catalogo", label: "Catálogo" },
  { href: "#contacto", label: "Contacto" },
];

export default function Header() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-sg-silver/20 bg-sg-black/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a href="#inicio" className="flex items-center gap-3">
          <Image
            src="/images/logo.jpeg"
            alt="SG Llantas"
            width={44}
            height={44}
            className="h-11 w-11 rounded-full object-cover"
            priority
          />
          <span className="font-heading text-xl uppercase tracking-wider text-white">
            <span className="text-chrome font-bold">SG</span>{" "}
            <span className="text-sg-red font-bold">Llantas</span>
          </span>
        </a>

        <nav className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="font-heading text-sm font-medium uppercase tracking-widest text-sg-silver transition-colors hover:text-white"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 rounded-sm bg-sg-red px-4 py-2 font-heading text-sm font-semibold uppercase tracking-wider text-white shadow-glow transition-transform hover:scale-105 hover:bg-sg-red-dark"
        >
          <WhatsAppIcon className="h-4 w-4" />
          <span className="hidden sm:inline">Cotiza ahora</span>
          <span className="sm:hidden">Cotizar</span>
        </a>
      </div>
    </header>
  );
}
