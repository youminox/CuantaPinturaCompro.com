"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { SITE_DOMAIN } from "@/lib/site";

const NAV_LINKS = [
  { href: "/calculadora/", label: "Calculadora" },
  { href: "/pinturas-interior-y-exterior/", label: "Pinturas" },
  { href: "/humedades-imprimaciones-e-impermeabilizantes/", label: "Humedades" },
  { href: "/pistolas-de-pintar-y-equipos-airless/", label: "Pistolas" },
  { href: "/rodillos-brochas-y-extensores/", label: "Herramientas" },
  { href: "/guias/", label: "Guías" },
];

export default function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  // On the Home page, SolarDuskHero renders the integrated full-bleed Motionsites-style top navbar.
  if (pathname === "/") {
    return null;
  }

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#15181d]/95 text-white backdrop-blur-md">
      <div className="wrap flex h-16 items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-2.5">
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#f4f3eb] font-display text-sm font-black text-[#12151a]">
            CP
          </span>
          <span className="font-display text-base font-extrabold tracking-tight text-white">
            {SITE_DOMAIN}
          </span>
        </Link>

        <nav className="hidden items-center gap-6 lg:flex" aria-label="Navegación principal">
          {NAV_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-slate-300 transition-colors hover:text-[#f6e4c4]"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href="/calculadora/"
            className="hidden rounded-lg bg-[#f4f3eb] px-4 py-2 font-display text-xs font-extrabold text-[#12151a] transition-colors hover:bg-white sm:inline-flex"
          >
            Calcular Litros
          </Link>
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            className="inline-flex rounded-lg border border-white/15 px-3 py-1.5 text-xs font-semibold text-white lg:hidden"
            aria-expanded={mobileOpen}
            aria-label="Abrir menú"
          >
            {mobileOpen ? "Cerrar" : "Menú"}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-white/10 bg-[#15181d] px-5 py-4 lg:hidden">
          <nav className="flex flex-col gap-3">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="text-sm font-semibold text-slate-200 hover:text-[#f6e4c4]"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
