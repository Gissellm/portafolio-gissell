"use client";
import { useState } from "react";
import { Menu, X } from "lucide-react";

const links = [
  { href: "#inicio", label: "Inicio" }, { href: "#cifras", label: "Formación" }, { href: "#sobre-mi", label: "Sobre mí" },
  { href: "#servicios", label: "Lo que aporto" }, { href: "#campanas", label: "Campañas" }, { href: "#identidad-de-marca", label: "Identidad" },
  { href: "#propuestas", label: "Propuestas" }, { href: "#investigacion", label: "Investigación" }, { href: "#metricas", label: "Métricas" },
  { href: "#proceso", label: "Proceso" }, { href: "#contacto", label: "Contacto" },
];

export default function PortfolioNav() {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-[color:var(--border)] bg-[color:var(--cream)]/95 backdrop-blur-md">
      <nav aria-label="Navegación principal" className="page-container flex h-[4.5rem] items-center justify-between gap-5">
        <a aria-label="Gissell Mariscal, ir al inicio" className="display-type flex size-10 shrink-0 items-center justify-center rounded-full border border-[color:var(--terra)] text-sm text-[color:var(--deep-teal)]" href="#inicio" onClick={() => setMenuOpen(false)}>GM</a>
        <div className="hidden min-w-0 items-center gap-4 2xl:flex">
          {links.map((link) => <a className="whitespace-nowrap text-[0.68rem] font-medium text-[color:var(--muted-foreground)] transition-colors hover:text-[color:var(--deep-teal)]" href={link.href} key={link.href}>{link.label}</a>)}
        </div>
        <a className="hidden shrink-0 rounded-full bg-[color:var(--terra)] px-5 py-2.5 text-xs font-semibold text-[color:var(--ink-night)] transition-transform hover:-translate-y-0.5 2xl:inline-flex" href="#contacto">Hablemos</a>
        <button aria-expanded={menuOpen} aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"} className="inline-flex size-10 items-center justify-center rounded-lg hover:bg-[color:var(--paper)] 2xl:hidden" onClick={() => setMenuOpen((o) => !o)} type="button">
          {menuOpen ? <X aria-hidden="true" size={20} /> : <Menu aria-hidden="true" size={20} />}
        </button>
      </nav>
      {menuOpen ? (
        <div className="max-h-[calc(100svh-4.5rem)] overflow-y-auto border-t border-[color:var(--border)] bg-[color:var(--cream)] px-6 py-4 2xl:hidden">
          <div className="page-container flex flex-col gap-1">
            {links.map((link) => <a className="rounded-lg px-3 py-3 text-sm font-medium hover:bg-[color:var(--paper)]" href={link.href} key={link.href} onClick={() => setMenuOpen(false)}>{link.label}</a>)}
            <a className="mt-2 rounded-full bg-[color:var(--terra)] px-5 py-3 text-center text-sm font-semibold text-[color:var(--ink-night)]" href="#contacto" onClick={() => setMenuOpen(false)}>Hablemos</a>
          </div>
        </div>
      ) : null}
    </header>
  );
}
