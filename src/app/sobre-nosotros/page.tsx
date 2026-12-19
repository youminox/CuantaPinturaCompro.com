import type { Metadata } from "next";
import Link from "next/link";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: `Sobre Nosotros y Metodología Editorial — ${SITE_DOMAIN}`,
  description:
    "Conoce cómo investigamos, calculamos rendimientos reales de pintura y evaluamos pistolas, rodillos, pinturas e imprimaciones en CuantaPinturaCompro.com.",
  alternates: { canonical: `${SITE_URL}/sobre-nosotros/` },
  robots: { index: true, follow: true },
};

export default function SobreNosotrosPage() {
  return (
    <div className="wrap py-12 max-w-4xl">
      <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#a5641a]">
        E-E-A-T · Transparencia Editorial
      </p>
      <h1 className="mt-2 font-display text-3xl font-extrabold text-[#12151a] sm:text-5xl">
        Sobre {SITE_DOMAIN} y nuestra metodología de evaluación
      </h1>
      <div className="prose-cpc mt-6 space-y-4">
        <p>
          <strong>{SITE_DOMAIN}</strong> es una publicación independiente en español dirigida a propietarios, aficionados al bricolaje y pequeños reformistas en España y Latinoamérica que desean pintar viviendas, departamentos, oficinas o muebles sin equivocarse al calcular materiales ni malgastar presupuesto.
        </p>

        <h2>Cómo investigamos y evaluamos pinturas y herramientas</h2>
        <p>
          Cada guía técnica, tabla comparativa y análisis de producto en {SITE_DOMAIN} sigue un protocolo de cuatro verificaciones:
        </p>
        <ul className="list-disc pl-6 space-y-2 text-slate-700">
          <li>
            <strong>Verificación de ficha técnica oficial:</strong> Comprobamos rendimientos declarados (m²/L y m²/galón), densidad (kg/L), tiempos de secado y repintado, viscosidad DIN admisible, clasificación COV y compatibilidad por soporte (yeso, pladur/drywall, gotelé, madera, hierro y azulejos).
          </li>
          <li>
            <strong>Cálculo realista de obra:</strong> Corregimos los rendimientos teóricos de laboratorio aplicando factores reales de porosidad (+25% en pladur nuevo, +35% en gotelé) y merma por herramienta (+18% en pistolas HVLP y +25% en equipos Airless).
          </li>
          <li>
            <strong>Auditoría del catálogo real en Amazon:</strong> Analizamos únicamente marcas y modelos comercializados de forma estable en Amazon España y Amazon Estados Unidos/Latinoamérica (Bosch, Wagner, Graco, Einhell, Bruguer, Titanlux, Zinsser, Kilz, Sika, Rust-Oleum, Purdy, Wooster, Pentrilo, Tesa, FrogTape, 3M, Hailo y Werner), señalando tanto puntos fuertes como limitaciones reales.
          </li>
          <li>
            <strong>Independencia editorial:</strong> Ningún fabricante paga por aparecer en nuestros rankings ni por modificar veredictos. La web se financia mediante publicidad (Google AdSense) y comisiones del Programa de Afiliados de Amazon.
          </li>
        </ul>

        <h2>Responsable editorial y contacto</h2>
        <p>
          Este sitio web pertenece y es gestionado por <strong>{LEGAL_OWNER.name}</strong>, domiciliado en <strong>{LEGAL_OWNER.address}</strong>. Para consultas técnicas, correcciones de fichas o propuestas editoriales, escríbenos a{" "}
          <a href={`mailto:${LEGAL_OWNER.email}`} className="font-semibold text-[#a5641a] underline">
            {LEGAL_OWNER.email}
          </a>.
        </p>
        <p>
          <Link href="/calculadora/" className="font-bold text-[#a5641a] underline">
            Ir a la Calculadora Interactiva de Pintura →
          </Link>
        </p>
      </div>
    </div>
  );
}
