import Link from "next/link";
import { CLUSTERS, LEGAL_OWNER, SITE_DOMAIN } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="mt-16 border-t border-white/10 bg-[#14171c] text-slate-300">
      <div className="wrap py-14">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <Link href="/" className="inline-flex items-center gap-2.5">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#f4f3eb] font-display text-sm font-black text-[#12151a]">
                CP
              </span>
              <span className="font-display text-lg font-extrabold text-white">{SITE_DOMAIN}</span>
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-slate-400">
              Guía independiente en español para calcular litros y galones de pintura, elegir acabados, resolver humedades y comparar pinturas, pistolas y herramientas en Amazon para España y Latinoamérica.
            </p>
            <p className="mt-4 font-mono text-[11px] text-slate-400">
              Contacto oficial:{" "}
              <a href="mailto:info@charlielingan.com" className="underline hover:text-white">
                info@charlielingan.com
              </a>
            </p>
          </div>

          <div>
            <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-[#f6e4c4]">
              Pinturas y Superficies
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {CLUSTERS.slice(0, 4).map((c) => (
                <li key={c.id}>
                  <Link href={`/${c.id}/`} className="hover:text-white">
                    {c.shortName}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-[#f6e4c4]">
              Herramientas y Cálculo
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {CLUSTERS.slice(4).map((c) => (
                <li key={c.id}>
                  <Link href={`/${c.id}/`} className="hover:text-white">
                    {c.shortName}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/calculadora/" className="font-semibold text-[#f6e4c4] hover:text-white">
                  Calculadora de Pintura y Presupuesto →
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-[#f6e4c4]">
              Transparencia y Legal
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href="/sobre-nosotros/" className="hover:text-white">
                  Sobre Nosotros y Metodología
                </Link>
              </li>
              <li>
                <Link href="/aviso-de-afiliados/" className="hover:text-white">
                  Aviso de Afiliados de Amazon
                </Link>
              </li>
              <li>
                <Link href="/carlos-eden-lingan-borja/" className="hover:text-white">
                  Titular y Dirección Editorial
                </Link>
              </li>
              <li>
                <Link href="/aviso-legal/" className="hover:text-white">
                  Aviso Legal y Contacto
                </Link>
              </li>
              <li>
                <Link href="/politica-de-privacidad/" className="hover:text-white">
                  Política de Privacidad
                </Link>
              </li>
              <li>
                <Link href="/terminos-y-condiciones/" className="hover:text-white">
                  Términos y Condiciones
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-white/10 pt-6 text-xs leading-relaxed text-slate-500">
          <p>
            En calidad de Afiliado de Amazon, {SITE_DOMAIN} obtiene ingresos por las compras adscritas que cumplen los requisitos aplicables a través de enlaces hacia Amazon.es y Amazon.com, sin coste adicional para el usuario.
          </p>
          <p className="mt-2">
            © {new Date().getFullYear()} {SITE_DOMAIN}. Esta web es Propiedad de{" "}
            <Link
              href="/carlos-eden-lingan-borja/"
              className="font-semibold text-[#f6e4c4] underline decoration-[#d9913b] underline-offset-4 hover:text-white"
            >
              CARLOS EDEN LINGAN BORJA
            </Link>
            . Todos los derechos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}
